import { ArenaUuid, Authorizer, Dates, RecordFixer, Records } from '@openforis/arena-core'

import { RecordImportAction } from '@common/dataImport'
import * as Node from '@core/record/node'
import * as Record from '@core/record/record'
import * as NodeDef from '@core/survey/nodeDef'
import * as Survey from '@core/survey/survey'
import SystemError from '@core/systemError'
import * as User from '@core/user/user'
import * as Validation from '@core/validation/validation'
import type { JobParams } from '@server/job/job'
import * as ArenaSurveyFileZip from '@server/modules/arenaImport/service/arenaImport/model/arenaSurveyFileZip'
import DataImportBaseJob from '@server/modules/dataImport/service/dataImportJob/dataImportBaseJob'
import {
  determineRecordAction,
  findExistingRecordSummary,
  getRecordFormattedKeyValues,
  getRecordFormattedKeyValuesByDefUuid,
} from '@server/modules/dataImport/service/dataImportJob/recordImportMatcher'
import { createRecordEvaluationContext } from '@server/modules/record/manager/recordEvaluationContextDefault'
import * as RecordManager from '@server/modules/record/manager/recordManager'
import * as SurveyManager from '@server/modules/survey/manager/surveyManager'
import * as UserService from '@server/modules/user/service/userService'
import { UploadedRecordAction, type UploadedRecordInfo } from '../../recordsUploadedFromMobileEmail'

import { checkNodeIsValid } from './recordNodeChecks'

const resultKeys = {
  mergedRecordsMap: 'mergedRecordsMap',
  mergedSameRecordUuids: 'mergedSameRecordUuids',
}

export default class RecordsImportJob extends DataImportBaseJob {
  static readonly type = 'RecordsImportJob'
  mergedRecordsMap: { [recordUuid: ArenaUuid]: string }
  mergedSameRecordUuids: Set<ArenaUuid>
  recordsFileUuids: Set<ArenaUuid>
  uploadedRecordsInfo: UploadedRecordInfo[]
  userNamesByUuid: Map<ArenaUuid, string>
  userQualifierFilters: Awaited<ReturnType<typeof SurveyManager.fetchUserQualifierFilters>> | undefined

  constructor(params?: Partial<JobParams>) {
    super(RecordsImportJob.type, params)

    this.recordsFileUuids = new Set() // used to check validity of file UUIDs in FilesImportJob
    this.mergedRecordsMap = {} // maps the uuid of a record to the uuid of a *different* record it has been merged into (duplicate-key case)
    this.mergedSameRecordUuids = new Set() // uuids of records merged node-by-node with their own existing (same-uuid) server record
    this.uploadedRecordsInfo = [] // info about inserted or updated records, used to notify the survey admins
    this.userNamesByUuid = new Map()
  }

  async onStart() {
    await super.onStart()
    const { context, tx } = this
    const { surveyId } = context
    const recordsSummary = await RecordManager.fetchRecordsSummaryBySurveyId(
      {
        surveyId,
        offset: 0,
        limit: null,
      },
      tx
    )
    this.setContext({ existingRecordsSummary: recordsSummary.list })
  }

  async execute() {
    await super.execute()

    const { context } = this
    const { arenaSurveyFileZip } = context

    const recordSummaries = await ArenaSurveyFileZip.getRecords(arenaSurveyFileZip)
    this.total = recordSummaries.length

    if (this.total === 0) {
      throw new SystemError('dataImport.noRecordsFound')
    }

    const selectedRecordsUuids = context.selectedRecordsUuids ? new Set<ArenaUuid>(context.selectedRecordsUuids) : null

    // import records sequentially
    for (const recordSummary of recordSummaries) {
      if (this.isCancelRequestedOrNotRunning()) return

      const recordUuid = Record.getUuid(recordSummary)

      if (selectedRecordsUuids && !selectedRecordsUuids.has(recordUuid)) {
        // record excluded by the user in the import preview: skip it entirely
        this.skippedRecordsUuids.add(recordUuid)
        this.incrementProcessedItems()
        continue
      }

      const record = await ArenaSurveyFileZip.getRecord(arenaSurveyFileZip, recordUuid) // NOSONAR
      this.currentRecord = record
      await this.cleanupCurrentRecord() // NOSONAR

      await this.insertOrSkipRecord() // NOSONAR

      this.incrementProcessedItems()
    }
  }

  trackFileUuid = ({ node }) => {
    const fileUuid = Node.getFileUuid(node)
    if (fileUuid && (Node.isCreated(node) || Node.isUpdated(node))) {
      this.recordsFileUuids.add(fileUuid)
    }
  }

  trackFileUuids({ nodes }) {
    // keep track of file uuids found in record attribute values
    const { survey } = this.context
    for (const node of Object.values(nodes)) {
      const nodeDefUuid = Node.getNodeDefUuid(node)
      const nodeDef = Survey.getNodeDefByUuid(nodeDefUuid)(survey)
      if (NodeDef.isFile(nodeDef)) {
        this.trackFileUuid({ node })
      }
    }
  }

  async cleanupCurrentRecord() {
    const { context, currentRecord: record, user, tx } = this
    const { survey } = context

    const recordUuid = Record.getUuid(record)
    // check owner uuid: if user not defined, use the job user as owner
    const ownerUuidSource = Record.getOwnerUuid(record)
    const ownerSource = await UserService.fetchUserByUuid(ownerUuidSource, tx)
    record[Record.keys.ownerUuid] = ownerSource ? ownerUuidSource : User.getUuid(user)

    // remove invalid nodes
    const nodes = Record.getNodes(record)

    for (const [nodeUuid, node] of Object.entries(nodes)) {
      const nodeDefUuid = Node.getNodeDefUuid(node)
      const nodeDef = Survey.getNodeDefByUuid(nodeDefUuid)(survey)
      const { valid, error, warn } = await checkNodeIsValid({ survey, record, nodes, node, nodeDef }) // NOSONAR
      if (valid) {
        // ensure recordUuid is set in node
        node[Node.keys.recordUuid] = recordUuid
        Node.removeFlags({ sideEffect: true })(node)
      } else {
        const nodeDefName = nodeDef ? NodeDef.getName(nodeDef) : '<missing>'
        if (warn) {
          const messagePrefix = `record ${recordUuid}: node with uuid ${nodeUuid} and node def ${nodeDefName} (uuid ${nodeDefUuid})`
          this.logWarn(`${messagePrefix} ${warn}: skipping it`)
          delete nodes[nodeUuid]
        } else {
          throw new SystemError('dataImport.invalidNodeInRecord', {
            recordUuid,
            nodeUuid,
            nodeDefName,
            nodeDefUuid,
            details: error,
          })
        }
      }
    }
    // build index from scratch, with only the valid nodes
    this.currentRecord = Record.replaceNodes(nodes)(record)

    await this.insertMissingSingleNodes()
  }

  // records collected with an older survey version miss the nodes of the attributes and entities added later
  async insertMissingSingleNodes() {
    const { context, currentRecord: record, user } = this
    const { survey } = context

    const { record: recordWithMissingNodes, nodes: missingNodes } = RecordFixer.insertMissingSingleNodes({
      survey,
      record,
      sideEffect: true,
    })
    if (Object.keys(missingNodes).length === 0) return

    this.logDebug(`record ${Record.getUuid(record)}: inserting ${Object.keys(missingNodes).length} missing nodes`)

    // apply default values and applicability to the inserted nodes, then validate them and their dependents
    const { record: recordUpdated, nodes: nodesUpdated } = await Record.afterNodesUpdate({
      ...createRecordEvaluationContext({ user, survey }),
      record: recordWithMissingNodes,
      nodes: missingNodes,
      sideEffect: true,
    })
    for (const node of Object.values(nodesUpdated)) {
      Node.removeFlags({ sideEffect: true })(node)
    }
    this.currentRecord = recordUpdated
  }

  async insertOrSkipRecord() {
    const { context, currentRecord: record } = this
    const { survey, existingRecordsSummary, conflictResolutionStrategy } = context

    const recordUuid = Record.getUuid(record)

    const existingRecordSummary = await findExistingRecordSummary({
      survey,
      record,
      existingRecordsSummary,
      conflictResolutionStrategy,
    })
    const { action, existingRecordUuid } = await determineRecordAction({
      survey,
      record,
      existingRecordSummary,
      conflictResolutionStrategy,
    })

    switch (action) {
      case RecordImportAction.skip:
        this.skippedRecordsUuids.add(recordUuid)
        this.logDebug(`record ${recordUuid} skipped; it already exists`)
        break
      case RecordImportAction.overwrite:
        await this.mergeWithExistingRecord({ merge: false })
        break
      case RecordImportAction.merge:
        await this.mergeWithExistingRecord({ targetRecordUuid: existingRecordUuid, merge: true })
        break
      case RecordImportAction.insert:
      default:
        await this.insertNewRecord()
    }
  }

  async recordMatchesUserGroupQualifiers(record) {
    const { context, tx, user } = this
    const { survey } = context
    this.userQualifierFilters ??= await SurveyManager.fetchUserQualifierFilters({ user, survey }, tx)
    return RecordManager.recordMatchesQualifierFilters({ survey, record, qualifierFilters: this.userQualifierFilters })
  }

  async mergeWithExistingRecord({ targetRecordUuid: targetRecordUuidParam = null, merge = false } = {}) {
    const { context, currentRecord: record, tx, user } = this
    const { survey, surveyId } = context

    const recordUuid = Record.getUuid(record)
    const targetRecordUuid = targetRecordUuidParam ?? recordUuid

    this.logDebug(
      merge ? `merging record ${recordUuid} into existing record ${targetRecordUuid}` : `updating record ${recordUuid}`
    )

    const recordTarget = await RecordManager.fetchRecordAndNodesByUuid(
      { surveyId, recordUuid: targetRecordUuid, fetchForUpdate: true, user },
      tx
    )
    // check can update record
    if (!Authorizer.canEditRecord(user, recordTarget)) {
      const recordKeyValues = await getRecordFormattedKeyValues({ survey, record: recordTarget })
      throw new SystemError('dataImport.recordOwnedByAnotherUser', { recordUuid, recordKeyValues })
    }
    // records of other user groups (e.g. downloaded read-only) cannot be updated
    if (!(await this.recordMatchesUserGroupQualifiers(recordTarget))) {
      const recordKeyValues = await getRecordFormattedKeyValues({ survey, record: recordTarget })
      throw new SystemError('dataImport.recordOfAnotherUserGroup', { recordUuid, recordKeyValues })
    }

    const recordUpdateParams = {
      ...createRecordEvaluationContext({ user, survey }),
      recordSource: record,
      sideEffect: true,
    }
    const { record: recordTargetUpdated, nodes: nodesUpdated } = merge
      ? await Record.mergeRecords(recordUpdateParams)(recordTarget)
      : await Record.replaceUpdatedNodes(recordUpdateParams)(recordTarget)
    this.currentRecord = recordTargetUpdated

    this.trackFileUuids({ nodes: nodesUpdated })

    const recordSourceDateModified = Record.getDateModified(record)
    const recordTargetDateModified = Record.getDateModified(recordTarget)
    const dateModified =
      merge && Dates.isAfter(recordTargetDateModified, recordSourceDateModified)
        ? recordTargetDateModified
        : recordSourceDateModified
    await this.persistUpdatedNodes({ nodesUpdated, dateModified })

    this.updatedRecordsUuids.add(targetRecordUuid)
    await this.trackUploadedRecordInfo({ action: UploadedRecordAction.updated })
    if (merge) {
      if (targetRecordUuid !== recordUuid) {
        // duplicate-key merge into a *different* existing record: track the uuid mapping (used by clients to
        // reconcile their local copy of the now-superseded record)
        this.mergedRecordsMap[recordUuid] = targetRecordUuid
      } else {
        // same-uuid merge: the record was reconciled with its own newer server copy, not superseded by another
        // record, so it must not be flagged via mergedRecordsMap (clients treat that as "hide this record")
        this.mergedSameRecordUuids.add(recordUuid)
      }
    }
    this.logDebug(`record update complete (${Object.values(nodesUpdated).length} nodes modified)`)
  }

  async insertNewRecord() {
    const { context, user, currentRecord: record, tx } = this
    const { survey, surveyId } = context

    const recordUuid = Record.getUuid(record)
    this.logDebug(`inserting new record ${recordUuid}`)

    await RecordManager.insertRecord(user, surveyId, record, true, tx)

    // insert nodes (add them to batch persister)
    const nodesIndexedByUuid = Records.sortNodesByDepth(Record.getNodesArray(record))(record).reduce((acc, node) => {
      const nodeUuid = Node.getUuid(node)
      const nodeDefUuid = Node.getNodeDefUuid(node)
      // check that the node definition associated to the node has not been deleted from the survey
      const nodeDef = Survey.getNodeDefByUuid(nodeDefUuid)(survey)
      if (nodeDef) {
        node[Node.keys.created] = true // do side effect to avoid creating new objects
        acc[nodeUuid] = node
        if (NodeDef.isFile(nodeDef)) {
          this.trackFileUuid({ node })
        }
      } else {
        this.logDebug(
          `Record ${recordUuid}: missing node def with uuid ${nodeDefUuid} in node ${nodeUuid}; skipping it`
        )
      }
      return acc
    }, {})

    if (!Record.getDateModified(record)) {
      this.logDebug(`Empty date modified for record ${Record.getUuid(record)}`)
    }
    await this.persistUpdatedNodes({ nodesUpdated: nodesIndexedByUuid, dateModified: Record.getDateModified(record) })

    this.insertedRecordsUuids.add(recordUuid)
    await this.trackUploadedRecordInfo({ action: UploadedRecordAction.inserted })

    this.logDebug(`record insert complete (${Object.values(nodesIndexedByUuid).length} nodes inserted)`)
  }

  async fetchUserName(userUuid) {
    if (!this.userNamesByUuid.has(userUuid)) {
      const user = userUuid ? await UserService.fetchUserByUuid(userUuid, this.tx) : null
      this.userNamesByUuid.set(userUuid, user ? User.getName(user) : '')
    }
    return this.userNamesByUuid.get(userUuid)
  }

  async trackUploadedRecordInfo({ action }) {
    const { context, currentRecord: record } = this
    const { notifyAdmins, survey } = context
    if (!notifyAdmins) return

    const lang = Survey.getDefaultLanguage(Survey.getSurveyInfo(survey))
    const keyValuesByDefUuid = await getRecordFormattedKeyValuesByDefUuid({ survey, record })
    const keyValues = Object.entries(keyValuesByDefUuid).map(([nodeDefUuid, value]) => ({
      label: NodeDef.getLabel(Survey.getNodeDefByUuid(nodeDefUuid)(survey), lang),
      value: value ?? '',
    }))
    const validation = Record.getValidation(record)
    this.uploadedRecordsInfo.push({
      uuid: Record.getUuid(record),
      action,
      cycle: Record.getCycle(record),
      keyValues,
      ownerName: await this.fetchUserName(Record.getOwnerUuid(record)),
      dateCreated: Record.getDateCreated(record),
      dateModified: Record.getDateModified(record),
      errors: Validation.getErrorsCount(validation) ?? 0,
      warnings: Validation.getWarningsCount(validation) ?? 0,
    })
  }

  async beforeSuccess() {
    await super.beforeSuccess()
    this.setContext({ uploadedRecordsInfo: this.uploadedRecordsInfo })
    const recordsFileUuidsArray = Array.from(this.recordsFileUuids)
    const recordsFilesCount = recordsFileUuidsArray.length
    if (recordsFilesCount > 0) {
      this.logDebug(`found ${recordsFilesCount} files:`, recordsFileUuidsArray)
    }
    this.setContext({ recordsFileUuids: recordsFileUuidsArray })
  }

  async generateResult() {
    const result = await super.generateResult()
    result[resultKeys.mergedRecordsMap] = this.mergedRecordsMap
    result[resultKeys.mergedSameRecordUuids] = Array.from(this.mergedSameRecordUuids)
    return result
  }
}
