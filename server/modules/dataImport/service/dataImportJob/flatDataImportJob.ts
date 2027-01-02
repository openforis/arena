import { setImmediate as waitForEventLoop } from 'node:timers/promises'

import {
  type ArenaRecord,
  type ArenaRecordNode,
  type ArenaSurvey,
  ArenaUuid,
  Objects,
  RecordUpdateResult,
} from '@openforis/arena-core'

import * as Node from '@core/record/node'
import { NodeValues } from '@core/record/nodeValues'
import * as Record from '@core/record/record'
import * as NodeDef from '@core/survey/nodeDef'
import * as Survey from '@core/survey/survey'
import * as SurveyFile from '@core/survey/surveyFile'
import * as Validation from '@core/validation/validation'
import * as ValidationResult from '@core/validation/validationResult'
import {
  createRecordEvaluationContext,
  RecordProvidersDefault,
} from '@server/modules/record/manager/recordEvaluationContextDefault'
import * as RecordManager from '@server/modules/record/manager/recordManager'
import { RecordsUpdateThreadService } from '@server/modules/record/service/update/surveyRecordsThreadService'
import * as SurveyManager from '@server/modules/survey/manager/surveyManager'
import * as FlatDataReader from '@server/utils/file/flatDataReader'
import {
  assertTableImportAllowed,
  resolveTableImportDestination,
  type TableImportDestination,
} from '../tableImportDestination'
import { formatTableImportKeyValues } from '../tableImportKeyFormat'
import { classifyTableImportRow } from '../tableImportRowClassifier'
import {
  buildExistingTableImportRowValuesByName,
  buildIncomingTableImportRowValuesByName,
} from '../tableImportRowValues'

import DataImportBaseJob from './dataImportBaseJob'
import { DataImportFileReader } from './dataImportFileReader'
import { DataImportFlatDataFileReader } from './dataImportFlatDataFileReader'
import { DataImportJobRecordProvider } from './recordProvider'

const defaultErrorKey = 'error'
// Maximum time (ms) spent processing rows without letting the event loop process timers and messages.
const eventLoopYieldIntervalMillis = 200

const formatImportErrorDetails = (error: unknown): string => {
  if (error instanceof Error && error.message) return error.message
  if (typeof error === 'string' || typeof error === 'number' || typeof error === 'boolean') return String(error)
  return 'Unknown error'
}

const isKeyedImportError = (error: unknown): error is { key?: string; params?: unknown } =>
  typeof error === 'object' && error !== null

const getOrCreateTableImportEntity = async ({
  record,
  valuesByDefUuid,
  tableImportDestination,
  insertMissingNodes,
  sideEffect,
  entityKeysIndexCache,
  evaluationContext,
}: {
  record: ArenaRecord
  valuesByDefUuid: Record<string, unknown>
  tableImportDestination: TableImportDestination
  insertMissingNodes: boolean
  sideEffect: boolean
  entityKeysIndexCache: Record.EntityKeysIndexCache
  evaluationContext: ReturnType<typeof createRecordEvaluationContext>
}) => {
  const { parentNodeUuid, nodeDefUuid } = tableImportDestination
  const parentNode = Record.getNodeByUuid(parentNodeUuid)(record)
  if (!parentNode) {
    throw new Error(`Table import parent node not found: ${parentNodeUuid}`)
  }

  return Record.getOrCreateEntityByKeys({
    ...evaluationContext,
    entityDefUuid: nodeDefUuid,
    parentNode,
    valuesByDefUuid,
    insertMissingNodes,
    sideEffect,
    updateDependents: false,
    entityKeysIndexCache,
  })(record)
}

const buildTableImportKey = ({
  survey,
  nodeDefUuid,
  valuesByDefUuid,
}: {
  survey: ArenaSurvey
  nodeDefUuid: ArenaUuid
  valuesByDefUuid: Record<string, unknown>
}) => {
  const tableDef = Survey.getNodeDefByUuid(nodeDefUuid)(survey)
  return Survey.getNodeDefKeys(tableDef)(survey)
    .map((keyDef) => JSON.stringify(valuesByDefUuid[NodeDef.getUuid(keyDef)] ?? null))
    .join('|')
}

const areTableImportValuesEqual = ({
  survey,
  tableDefUuid,
  key,
  left,
  right,
}: {
  survey: ArenaSurvey
  tableDefUuid: ArenaUuid
  key: string
  left: unknown
  right: unknown
}) => {
  const nodeDef = Survey.getNodeDefByName(key)(survey)
  if (!nodeDef || NodeDef.getParentUuid(nodeDef) !== tableDefUuid) return left === right
  return NodeValues.isValueEqual({ survey, nodeDef, value: left, valueSearch: right })
}

const determineAncestorMultipleEntityDefUuid = ({
  survey,
  nodeDefUuid,
}: {
  survey: ArenaSurvey
  nodeDefUuid: ArenaUuid
}) => {
  const nodeDef = Survey.getNodeDefByUuid(nodeDefUuid)(survey)
  const ancestorMultipleEntityDef = NodeDef.isMultipleAttribute(nodeDef)
    ? Survey.getNodeDefAncestorMultipleEntity(nodeDef)(survey)
    : nodeDef
  return NodeDef.getUuid(ancestorMultipleEntityDef)
}

/**
 * Counts the updated values: the updated attributes (entities can be updated only in their meta or date modified).
 * @param {!object} params - The parameters.
 * @param {!Array} params.nodes - The updated nodes.
 */
const countUpdatedValues = ({ survey, nodes }: { survey: ArenaSurvey; nodes: ArenaRecordNode[] }): number =>
  nodes.filter((node) => !NodeDef.isEntity(Survey.getNodeDefByUuid(Node.getNodeDefUuid(node))(survey))).length

type FlatDataFileReader = Awaited<ReturnType<typeof DataImportFlatDataFileReader.createReaderFromStream>>

export default class FlatDataImportJob extends DataImportBaseJob {
  static readonly type: string = 'DataImportJob'
  ancestorMultipleEntityDefUuid: ArenaUuid
  dataImportFileReader: DataImportFileReader | null
  entitiesCreated: number
  entitiesWithMultipleAttributesClearedByUuid: { [entityUuid: ArenaUuid]: boolean }
  entityKeysIndexCache: Record.EntityKeysIndexCache
  entityUuidTouchedByRecordUuid: { [recordUuid: ArenaUuid]: { [entityUuid: ArenaUuid]: boolean } }
  filesToDeleteByUuid: { [fileUuid: ArenaUuid]: SurveyFile.SurveyFile }
  flatDataReader: FlatDataFileReader | null
  lastEventLoopYieldTime: number
  nodesPendingDependentsUpdateByUuid: Map<ArenaUuid, ArenaRecordNode>
  updatedFilesByName: { [fileName: string]: SurveyFile.SurveyFile }
  updatedFilesByUuid: { [fileUuid: ArenaUuid]: SurveyFile.SurveyFile }
  tableImportAddedRows: number
  tableImportSeenKeys: Map<string, number>
  tableImportSkippedRows: number
  tableImportUpdatedRows: number

  constructor(params, type = FlatDataImportJob.type) {
    super(type, params)

    this.dataImportFileReader = null
    this.flatDataReader = null
    this.entitiesWithMultipleAttributesClearedByUuid = {} // used to clear multiple attribute values only once
    this.updatedFilesByUuid = {}
    this.updatedFilesByName = {}
    this.filesToDeleteByUuid = {}
    this.entityUuidTouchedByRecordUuid = {}
    this.entitiesCreated = 0
    // nodes (by uuid) updated in the current record whose dependent nodes (and validation) have not been updated yet:
    // dependents are evaluated once per record (instead of once per updated attribute) to avoid quadratic processing time
    // when the survey has expressions depending on many nodes (e.g. aggregate functions on multiple entities);
    // the node objects are the same ones passed to the batch persisters (their ids are set when they are inserted)
    this.nodesPendingDependentsUpdateByUuid = new Map()
    // index of the entities by key values, used to find the entity of every row without comparing the keys of all its siblings
    // (valid only for the current record)
    this.entityKeysIndexCache = new Record.EntityKeysIndexCache()
    this.lastEventLoopYieldTime = Date.now()
    this.tableImportAddedRows = 0
    this.tableImportUpdatedRows = 0
    this.tableImportSkippedRows = 0
    this.tableImportSeenKeys = new Map<string, number>()
  }

  getImportContext() {
    return { ...this.params, ...this.context }
  }

  async onStart() {
    await super.onStart()
    const survey = await this.fetchSurvey()
    const { includeFiles, filePath, insertNewRecords } = this.context

    const tableImportDestination = resolveTableImportDestination(this.getImportContext())
    if (tableImportDestination) {
      assertTableImportAllowed({ nodeDef: Survey.getNodeDefByUuid(tableImportDestination.nodeDefUuid)(survey) })
      if (insertNewRecords) {
        throw new Error('Table import cannot insert new root records')
      }
      this.setContext({ survey, tableImportDestination })
    } else {
      this.setContext({ survey })
    }

    this.dataImportFileReader = new DataImportFileReader({ filePath, includeFiles })
    await this.dataImportFileReader.init()

    const { nodeDefUuid } = this.getImportContext()
    // determine ancestor multiple entity definition that will be considererd during data import
    this.ancestorMultipleEntityDefUuid = determineAncestorMultipleEntityDefUuid({ survey, nodeDefUuid })
  }

  async calculatTotalItems() {
    const { filePath, fileFormat } = this.context

    this.total = await FlatDataReader.calculateTotalRowsFromFile({ filePath, fileFormat })
  }

  shouldCalculatedTotalItems() {
    return true
  }

  async execute() {
    await super.execute()

    const { context } = this
    const { abortOnErrors, dryRun } = context

    this.validateParameters()

    if (this.shouldCalculatedTotalItems()) {
      await this.calculatTotalItems()
    }

    await this.fetchRecordsSummary()
    await this.fetchUserQualifierFilters()

    this.flatDataReader = await this.createFlatDataReader()
    await this.startFlatDataReader()

    if (!this.isCanceled()) {
      await this.updatePendingDependentsSafe()
    }

    if (!this.hasErrors() && this.processed === 0) {
      // Error: empty file
      this._addError(Validation.messageKeys.dataImport.emptyFile)
    }
    if (this.isRunning() && this.hasErrors() && abortOnErrors && !dryRun) {
      this.logDebug('Errors found and abortOnErrors is true: aborting transaction')
      await this.setStatusFailed()
      throw new Error('abort_transaction')
    } else {
      this.setContext({
        dataImportFileReader: this.dataImportFileReader,
        updatedFilesByUuid: this.updatedFilesByUuid,
        filesToDeleteByUuid: this.filesToDeleteByUuid,
        entityUuidTouchedByRecordUuid: this.entityUuidTouchedByRecordUuid,
      })
    }
  }

  validateParameters() {
    const { survey, nodeDefUuid, insertNewRecords } = this.context

    if (!nodeDefUuid || !Survey.getNodeDefByUuid(nodeDefUuid)(survey)) {
      throw new Error('Entity to import data into not specified')
    }

    if (insertNewRecords) {
      // when inserting new records, only root entity can be selected
      const rootEntityDef = Survey.getNodeDefRoot(survey)
      if (NodeDef.getUuid(rootEntityDef) !== nodeDefUuid) {
        throw new Error('New records can be inserted only selecting the root entity definition')
      }
    }
  }

  fetchSurvey() {
    const { surveyId, tx } = this
    const { cycle } = this.context

    return SurveyManager.fetchSurveyAndNodeDefsAndRefDataBySurveyId(
      { surveyId, cycle, draft: false, advanced: true },
      tx
    )
  }

  async fetchRecordsSummary() {
    const { surveyId, tx } = this
    const { cycle } = this.context

    // fetch all records summary once to make the record fetch faster
    const recordsSummary = await RecordManager.fetchRecordsSummaryBySurveyId(
      {
        surveyId,
        cycle,
        offset: 0,
        limit: null,
      },
      tx
    )

    this.setContext({ recordsSummary: recordsSummary.list })
  }

  async fetchUserQualifierFilters() {
    const { context, tx, user } = this
    const { survey } = context

    // records of other user groups cannot be updated (see DataImportRecordPermissions)
    const userQualifierFilters = await SurveyManager.fetchUserQualifierFilters({ user, survey }, tx)
    this.setContext({ userQualifierFilters })
  }

  async createFlatDataReader() {
    const { cycle, survey, fileFormat, includeFiles } = this.context
    const tableImportDestination = resolveTableImportDestination(this.getImportContext())
    const nodeDefUuid = tableImportDestination?.nodeDefUuid ?? this.context.nodeDefUuid

    const stream = await this.dataImportFileReader.getCsvFileStream()

    return DataImportFlatDataFileReader.createReaderFromStream({
      stream,
      fileFormat,
      survey,
      categoryItemProvider: RecordProvidersDefault.categoryItemProvider,
      taxonProvider: RecordProvidersDefault.taxonProvider,
      cycle,
      nodeDefUuid,
      includeFiles,
      omitAncestorKeys: Boolean(tableImportDestination),
      onRowItem: (item) => this.onRowItem(item),
    })
  }

  async startFlatDataReader() {
    try {
      await this.flatDataReader.start()
    } catch (e) {
      const errorKey = e.key || e.toString()
      const errorParams = e.params
      this._addError(errorKey, errorParams)
    }
  }

  async cancel() {
    await super.cancel()
    this.flatDataReader?.cancel()
  }

  async setStatusFailed() {
    await super.setStatusFailed()
    this.flatDataReader?.cancel()
  }

  getRecordEvaluationContext() {
    const { survey, user } = this.context
    return createRecordEvaluationContext({ user, survey })
  }

  findTableImportEntity({
    record,
    valuesByDefUuid,
    tableImportDestination,
  }: {
    record: ArenaRecord
    valuesByDefUuid: Record<string, unknown>
    tableImportDestination: TableImportDestination
  }) {
    const { survey } = this.getRecordEvaluationContext()
    const { parentNodeUuid, nodeDefUuid } = tableImportDestination
    const parentNode = Record.getNodeByUuid(parentNodeUuid)(record)
    if (!parentNode) return null

    return Record.findChildByKeyValues({
      survey,
      parentNode,
      childDefUuid: nodeDefUuid,
      keyValuesByDefUuid: valuesByDefUuid,
      entityKeysIndexCache: this.entityKeysIndexCache,
    })(record)
  }

  recordTableImportDryRunClassification({
    existingEntity,
    record,
    tableImportDestination,
    valuesByDefUuid,
    rowErrors,
    hasInvalidKeys,
  }: {
    existingEntity: ArenaRecordNode | null
    record: ArenaRecord
    tableImportDestination: TableImportDestination
    valuesByDefUuid: Record<string, unknown>
    rowErrors: unknown[]
    hasInvalidKeys: boolean
  }) {
    const { survey } = this.getRecordEvaluationContext()
    const { nodeDefUuid } = tableImportDestination
    let errors = rowErrors
    if (rowErrors.length === 0 && hasInvalidKeys) {
      errors = [{ key: 'invalidKeys' }]
    }
    const incomingValues = buildIncomingTableImportRowValuesByName({
      survey,
      tableDefUuid: nodeDefUuid,
      valuesByDefUuid,
    })
    const existingValues = existingEntity
      ? buildExistingTableImportRowValuesByName({
          survey,
          tableDefUuid: nodeDefUuid,
          record,
          entity: existingEntity,
          valuesByDefUuid,
        })
      : null

    switch (
      classifyTableImportRow({
        existingValues,
        incomingValues,
        errors,
        areValuesEqual: (key, left, right) =>
          areTableImportValuesEqual({ survey, tableDefUuid: nodeDefUuid, key, left, right }),
      })
    ) {
      case 'add':
        this.tableImportAddedRows += 1
        break
      case 'update':
        this.tableImportUpdatedRows += 1
        break
      case 'skip':
        this.tableImportSkippedRows += 1
        break
      default:
        break
    }
  }

  fetchOrCreateRecord({ valuesByDefUuid }) {
    const { currentRecord, tx } = this
    const flushCallback = async () => {
      // dependents must be updated (and persisted) before another record is fetched
      await this.updatePendingDependents()
      await this.flushBatchPersisters()
    }
    return DataImportJobRecordProvider.fetchOrCreateRecord({
      valuesByDefUuid,
      currentRecord,
      flushCallback,
      context: this.getImportContext(),
      tx,
    })
  }

  async onRowItem({ valuesByDefUuid, refDataByDefUuid, errors, hasInvalidKeys }) {
    await this.yieldToEventLoopIfNeeded()
    if (this.isCanceled()) return

    this.incrementProcessedItems()
    if (this.processed % 1000 === 0) {
      this.logDebug(`${this.processed} items processed`)
    }

    for (const error of errors) {
      this._addError(error.key || error.toString(), error.params)
    }

    const tableImportDestination = resolveTableImportDestination(this.getImportContext())
    if (
      this.rejectDuplicateTableImportKey({ tableImportDestination, valuesByDefUuid, refDataByDefUuid, hasInvalidKeys })
    ) {
      return
    }
    if (this.skipRowWithInvalidKeys({ tableImportDestination, valuesByDefUuid, errors, hasInvalidKeys })) {
      return
    }

    try {
      await this.importParsedRow({ valuesByDefUuid, refDataByDefUuid, errors, hasInvalidKeys, tableImportDestination })
    } catch (e) {
      this.recordRowImportFailure({ error: e, tableImportDestination, valuesByDefUuid, hasInvalidKeys })
    }
  }

  rejectDuplicateTableImportKey({
    tableImportDestination,
    valuesByDefUuid,
    refDataByDefUuid,
    hasInvalidKeys,
  }: {
    tableImportDestination: TableImportDestination | null
    valuesByDefUuid: Record<string, unknown>
    refDataByDefUuid: Record<string, Record<string, unknown> | null>
    hasInvalidKeys: boolean
  }): boolean {
    if (!tableImportDestination || hasInvalidKeys) return false

    const survey = this.context.survey
    const tableKey = buildTableImportKey({
      survey,
      nodeDefUuid: tableImportDestination.nodeDefUuid,
      valuesByDefUuid,
    })
    const duplicateRow = this.tableImportSeenKeys.get(tableKey)
    if (duplicateRow === undefined) {
      // Same row number as the errors list: the header is row 1.
      this.tableImportSeenKeys.set(tableKey, this.processed + 1)
      return false
    }

    const duplicateError = {
      key: Validation.messageKeys.dataImport.tableImportDuplicateKey,
      params: {
        duplicateRow,
        keyValues: formatTableImportKeyValues({
          survey,
          nodeDefUuid: tableImportDestination.nodeDefUuid,
          valuesByDefUuid,
          refDataByDefUuid,
        }),
      },
    }
    this._addError(duplicateError.key, duplicateError.params)
    if (this.context.dryRun) {
      this.recordTableImportDryRunClassification({
        existingEntity: null,
        record: this.currentRecord ?? ({} as ArenaRecord),
        tableImportDestination,
        valuesByDefUuid,
        rowErrors: [duplicateError],
        hasInvalidKeys,
      })
    }
    return true
  }

  skipRowWithInvalidKeys({
    tableImportDestination,
    valuesByDefUuid,
    errors,
    hasInvalidKeys,
  }: {
    tableImportDestination: TableImportDestination | null
    valuesByDefUuid: Record<string, unknown>
    errors: { key?: string; params?: unknown; toString: () => string }[]
    hasInvalidKeys: boolean
  }): boolean {
    if (!hasInvalidKeys) return false
    // the row cannot be matched with a record or entity: trying it would only add misleading "key not specified" errors
    if (this.context.dryRun && tableImportDestination) {
      this.recordTableImportDryRunClassification({
        existingEntity: null,
        record: this.currentRecord ?? ({} as ArenaRecord),
        tableImportDestination,
        valuesByDefUuid,
        rowErrors: errors,
        hasInvalidKeys,
      })
    }
    return true
  }

  recordRowImportFailure({
    error,
    tableImportDestination,
    valuesByDefUuid,
    hasInvalidKeys,
  }: {
    error: unknown
    tableImportDestination: TableImportDestination | null
    valuesByDefUuid: Record<string, unknown>
    hasInvalidKeys: boolean
  }) {
    const keyedError = isKeyedImportError(error) ? error : {}
    const errorKey = keyedError.key ?? Validation.messageKeys.dataImport.errorUpdatingValues
    const errorParams = keyedError.params ?? { details: formatImportErrorDetails(error) }
    this._addError(errorKey, errorParams)
    if (this.context.dryRun && tableImportDestination) {
      this.recordTableImportDryRunClassification({
        existingEntity: null,
        record: this.currentRecord ?? ({} as ArenaRecord),
        tableImportDestination,
        valuesByDefUuid,
        rowErrors: [{ key: errorKey, params: errorParams }],
        hasInvalidKeys,
      })
    }
  }

  async importParsedRow({
    valuesByDefUuid,
    refDataByDefUuid,
    errors,
    hasInvalidKeys,
    tableImportDestination,
  }: {
    valuesByDefUuid: Record<string, unknown>
    refDataByDefUuid: Record<string, Record<string, unknown> | null>
    errors: unknown[]
    hasInvalidKeys: boolean
    tableImportDestination: TableImportDestination | null
  }) {
    const { includeFiles, insertMissingNodes, dryRun } = this.context
    const previousRecord = this.currentRecord
    const { record, newRecord } = await this.fetchOrCreateRecord({ valuesByDefUuid })
    if (previousRecord && Record.getUuid(previousRecord) !== Record.getUuid(record)) {
      // moving to another record: update dependents of the previous one (this.currentRecord is still the previous one)
      await this.updatePendingDependents()
    }
    if (Record.getUuid(previousRecord) !== Record.getUuid(record)) {
      this.entityKeysIndexCache = new Record.EntityKeysIndexCache()
    }
    this.currentRecord = record
    const recordUuid = Record.getUuid(this.currentRecord)

    // when importing files, do not do side effect on record: it's necessary to keep track of updated/deleted file uuids (see updateFilesSummary function)
    const sideEffect = !includeFiles

    const updateResult = new RecordUpdateResult({ record: this.currentRecord })
    if (newRecord) {
      for (const node of Record.getNodesArray(record)) {
        updateResult.addNode(node, { sideEffect: true })
      }
      this.currentRecord = updateResult.record
    }

    const entityLookup = await this.lookupImportEntity({
      valuesByDefUuid,
      refDataByDefUuid,
      tableImportDestination,
      insertMissingNodes,
      sideEffect,
    })
    const { entity, updateResult: entityUpdateResult } = entityLookup

    if (Node.isCreated(entity)) {
      this.entitiesCreated += 1
    }

    if (dryRun && tableImportDestination) {
      this.recordTableImportDryRunClassification({
        existingEntity: Node.isCreated(entity) ? null : entity,
        record: this.currentRecord,
        tableImportDestination,
        valuesByDefUuid,
        rowErrors: errors,
        hasInvalidKeys,
      })
      return
    }

    const entityUuid = Node.getUuid(entity)
    Objects.setInPath({ obj: this.entityUuidTouchedByRecordUuid, path: [recordUuid, entityUuid], value: true })

    updateResult.merge(entityUpdateResult)
    this.currentRecord = updateResult.record

    await this.clearMultipleAttributeValues({ entity, valuesByDefUuid, sideEffect })

    const updateResultUpdateAttributes = await Record.updateAttributesInEntityWithValues({
      ...this.getRecordEvaluationContext(),
      entity,
      valuesByDefUuid,
      refDataByDefUuid,
      sideEffect,
      updateDependents: false,
    })(this.currentRecord)

    updateResult.merge(updateResultUpdateAttributes)
    this.currentRecord = updateResult.record

    const { nodes: nodesUpdated } = updateResult
    await this.persistUpdatedNodes({ nodesUpdated })

    for (const node of Object.values(nodesUpdated)) {
      if (!Node.isDeleted(node)) {
        this.nodesPendingDependentsUpdateByUuid.set(Node.getUuid(node), node)
      }
    }

    this.updateImportCounts({ newRecord, record, recordUuid, nodesUpdated })
  }

  async lookupImportEntity({
    valuesByDefUuid,
    refDataByDefUuid,
    tableImportDestination,
    insertMissingNodes,
    sideEffect,
  }: {
    valuesByDefUuid: Record<string, unknown>
    refDataByDefUuid: Record<string, Record<string, unknown> | null>
    tableImportDestination: TableImportDestination | null
    insertMissingNodes: boolean
    sideEffect: boolean
  }) {
    const evaluationContext = this.getRecordEvaluationContext()
    if (tableImportDestination) {
      return getOrCreateTableImportEntity({
        record: this.currentRecord,
        valuesByDefUuid,
        tableImportDestination,
        insertMissingNodes,
        sideEffect,
        entityKeysIndexCache: this.entityKeysIndexCache,
        evaluationContext,
      })
    }
    return Record.getOrCreateEntityByKeys({
      ...evaluationContext,
      entityDefUuid: this.ancestorMultipleEntityDefUuid,
      valuesByDefUuid,
      refDataByDefUuid,
      insertMissingNodes,
      sideEffect,
      updateDependents: false,
      entityKeysIndexCache: this.entityKeysIndexCache,
    })(this.currentRecord)
  }

  updateImportCounts({
    newRecord,
    record,
    recordUuid,
    nodesUpdated,
  }: {
    newRecord: boolean
    record: ArenaRecord
    recordUuid: ArenaUuid
    nodesUpdated: Record<string, ArenaRecordNode>
  }) {
    const nodesUpdatedArray = Object.values(nodesUpdated)
    if (newRecord) {
      this.updatedValues += Record.getNodesArray(this.currentRecord).length
      this.insertedRecordsUuids.add(recordUuid)
    } else if (nodesUpdatedArray.length > 0) {
      this.updatedValues += countUpdatedValues({ survey: this.context.survey, nodes: nodesUpdatedArray })
      this.updatedRecordsUuids.add(recordUuid)
    }
    this.updateFilesSummary({ originalRecord: record, nodesUpdatedArray })
  }

  /**
   * Rows can be processed without doing any I/O (e.g. dry run, or when the record has already been fetched):
   * the event loop has to be released periodically, otherwise timers (e.g. job progress notifications)
   * and messages (e.g. job cancel requests) would be processed only when all the rows have been processed.
   * @returns {Promise<void>} - The promise that resolves when the event loop has been released (if needed).
   */
  async yieldToEventLoopIfNeeded() {
    const now = Date.now()
    if (now - this.lastEventLoopYieldTime < eventLoopYieldIntervalMillis) return
    await waitForEventLoop()
    this.lastEventLoopYieldTime = Date.now()
  }

  /**
   * Updates the dependent nodes and the validation of the nodes updated in the current record since the last call,
   * and persists the changes.
   * @returns {Promise<void>} - The promise that resolves when the update is completed.
   */
  async updatePendingDependents() {
    const { context, currentRecord } = this
    const pendingNodesByUuid = this.nodesPendingDependentsUpdateByUuid
    if (pendingNodesByUuid.size === 0) return

    const { includeFiles } = context

    const nodesUpdated = {}
    pendingNodesByUuid.forEach((_node, nodeUuid) => {
      const node = Record.getNodeByUuid(nodeUuid)(currentRecord)
      if (node) {
        nodesUpdated[nodeUuid] = node
      }
    })
    this.nodesPendingDependentsUpdateByUuid = new Map()

    if (Object.keys(nodesUpdated).length === 0) return

    const { record: recordUpdated, nodes: nodesUpdatedWithDependents } = await Record.afterNodesUpdate({
      ...this.getRecordEvaluationContext(),
      record: currentRecord,
      nodes: nodesUpdated,
      sideEffect: !includeFiles,
    })
    this.currentRecord = recordUpdated

    // persist only the nodes changed by the dependents update (the original nodes have already been persisted)
    const nodesChanged = Object.values(nodesUpdatedWithDependents).filter(
      (node) => Node.isCreated(node) || Node.isUpdated(node) || Node.isDeleted(node)
    )

    // nodes inserted in this same batch have no id yet (it is set when they are inserted) and the updates use it:
    // insert them now and copy the id from the node object that has been inserted
    const nodesWithoutId = nodesChanged.filter((node) => !Node.getId(node))
    if (nodesWithoutId.length > 0) {
      await this.nodesInsertBatchPersister.flush()
      nodesWithoutId.forEach((node) => {
        const nodeId = Node.getId(pendingNodesByUuid.get(Node.getUuid(node)))
        if (nodeId) {
          node.id = nodeId
        }
      })
    }
    await this.persistUpdatedNodes({ nodesUpdated: nodesChanged })

    const recordUuid = Record.getUuid(recordUpdated)
    if (nodesChanged.length > 0 && !this.insertedRecordsUuids.has(recordUuid)) {
      this.updatedValues += countUpdatedValues({ survey: this.context.survey, nodes: nodesChanged })
      this.updatedRecordsUuids.add(recordUuid)
    }
  }

  async updatePendingDependentsSafe() {
    try {
      await this.updatePendingDependents()
    } catch (e) {
      const { key, params } = e
      const errorKey = key ?? Validation.messageKeys.dataImport.errorUpdatingValues
      const errorParams = params ?? { details: formatImportErrorDetails(e) }
      this._addError(errorKey, errorParams)
    }
  }

  async clearMultipleAttributeValues({ entity, valuesByDefUuid, sideEffect }) {
    const { context } = this
    const { survey } = context

    const multipleAttributeDefsBeingUpdated = Object.keys(valuesByDefUuid)
      .map((nodeDefUuid) => Survey.getNodeDefByUuid(nodeDefUuid)(survey))
      .filter(NodeDef.isMultipleAttribute)
    const entityUuid = Node.getUuid(entity)
    if (multipleAttributeDefsBeingUpdated.length > 0 && !this.entitiesWithMultipleAttributesClearedByUuid[entityUuid]) {
      const nodeDefUuidsToClear = multipleAttributeDefsBeingUpdated.map(NodeDef.getUuid)
      const entityClearUpdateResult = await Record.deleteNodesInEntityByNodeDefUuid({
        ...this.getRecordEvaluationContext(),
        entity,
        nodeDefUuids: nodeDefUuidsToClear,
        sideEffect,
      })(this.currentRecord)

      this.currentRecord = entityClearUpdateResult.record
      this.entitiesWithMultipleAttributesClearedByUuid[entityUuid] = true

      await this.persistUpdatedNodes({ nodesUpdated: entityClearUpdateResult.nodes })
    }
  }

  updateFilesSummary({ originalRecord, nodesUpdatedArray }) {
    const { context, updatedFilesByUuid, updatedFilesByName, filesToDeleteByUuid } = this
    const { survey } = context
    nodesUpdatedArray.forEach((node) => {
      const nodeDefUuid = Node.getNodeDefUuid(node)
      const nodeDef = Survey.getNodeDefByUuid(nodeDefUuid)(survey)
      if (NodeDef.isFile(nodeDef)) {
        const oldNode = Record.getNodeByUuid(Node.getUuid(node))(originalRecord)
        if (!Node.isValueBlank(oldNode)) {
          const fileToDeleteUuid = Node.getFileUuid(oldNode)
          filesToDeleteByUuid[fileToDeleteUuid] = SurveyFile.createFileFromNode({ node: oldNode })
        }
        if (!Node.isValueBlank(node)) {
          const fileSummary = SurveyFile.createFileFromNode({ node })
          const fileUuid = SurveyFile.getUuid(fileSummary)
          // check duplicates
          if (updatedFilesByUuid[fileUuid]) {
            throw new Error('File with same uuid already inserted: ' + fileUuid)
          }
          const fileName = SurveyFile.getName(fileSummary)
          if (updatedFilesByName[fileName]) {
            throw new Error('File with same name already inserted: ' + fileName)
          }
          updatedFilesByUuid[fileUuid] = fileSummary
          updatedFilesByName[fileName] = fileSummary
        }
      }
    })
  }

  async onEnd() {
    await super.onEnd()
    const { keepReaderOpenOnEnd } = this.context
    if (!keepReaderOpenOnEnd) {
      this.dataImportFileReader?.close()
    }
  }

  async generateResult() {
    const result = await super.generateResult()
    const { context, entitiesCreated, tableImportAddedRows, tableImportSkippedRows, tableImportUpdatedRows } = this
    const { dryRun } = context
    const tableImportDestination = resolveTableImportDestination(this.getImportContext())
    if (dryRun && tableImportDestination) {
      return {
        ...result,
        dryRun,
        entitiesCreated,
        addedRows: tableImportAddedRows,
        updatedRows: tableImportUpdatedRows,
        skippedRows: tableImportSkippedRows,
      }
    }
    return { ...result, dryRun, entitiesCreated }
  }

  async beforeSuccess() {
    await super.beforeSuccess()
    const { surveyId } = this
    const { cycle } = this.context

    // clear records from update thread
    this.updatedRecordsUuids.forEach((recordUuid) =>
      RecordsUpdateThreadService.clearRecordDataFromThread({ surveyId, cycle, draft: false, recordUuid })
    )
  }

  _addError(key, params = {}) {
    // keep the errors already found in the same row
    const errorKey = String(this.processed + 1)
    const rowValidation = this.errors[errorKey]?.[defaultErrorKey]
    const rowErrors = rowValidation ? Validation.getErrors(rowValidation) : []
    this.addError(
      {
        [defaultErrorKey]: Validation.newInstance(false, {}, [...rowErrors, ValidationResult.newInstance(key, params)]),
      },
      errorKey
    )
  }

  getError() {
    return Object.values(this.errors)[0]?.[defaultErrorKey]
  }
}
