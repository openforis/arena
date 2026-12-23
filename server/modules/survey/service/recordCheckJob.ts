import {
  ArenaAnyNodeDef,
  type ArenaRecord,
  type ArenaRecordNode,
  type ArenaSurvey,
  type ArenaUser,
  ArenaUuid,
  Objects,
} from '@openforis/arena-core'

import * as A from '@core/arena'
import * as Node from '@core/record/node'
import * as Record from '@core/record/record'
import * as RecordValidation from '@core/record/recordValidation'
import * as NodeDef from '@core/survey/nodeDef'
import * as NodeDefValidations from '@core/survey/nodeDefValidations'
import * as Survey from '@core/survey/survey'
import * as Validation from '@core/validation/validation'
import BatchPersister from '@server/db/batchPersister'
import type { DbClient } from '@server/db/db'
import * as DbUtils from '@server/db/dbUtils'
import Job, { type JobParams } from '@server/job/job'
import * as RecordManager from '../../record/manager/recordManager'
import * as SurveyManager from '../manager/surveyManager'

import { findNodeDefUuidsAffectedByCategoryOrTaxonomyExtraPropChanges } from './publish/nodeDefExtraPropDependencyUtils'

// Per-record/per-step tracing is too noisy to leave on for routine runs, but invaluable when a
// publish is slow or looks stuck. Flip to true to re-enable it.
const VERBOSE_LOGGING = false

export default class RecordCheckJob extends Job {
  nodesBatchInserter: BatchPersister<ArenaRecordNode>
  nodesBatchUpdater: BatchPersister<ArenaRecordNode>
  surveyAndNodeDefsByCycle: Record<string, any>

  static readonly type: string = 'RecordCheckJob'

  constructor(params?: Partial<JobParams>) {
    super(RecordCheckJob.type, params)

    this.surveyAndNodeDefsByCycle = {} // Cache of surveys and updated node defs by cycle
    this.nodesBatchInserter = new BatchPersister(this.nodesBatchInsertHandler.bind(this), 2500)
    this.nodesBatchUpdater = new BatchPersister(this.nodesBatchUpdateHandler.bind(this), 2500)
  }

  // Like logDebug, but silenced unless VERBOSE_LOGGING is on - use for per-record/per-step tracing
  // that would otherwise flood the logs on a survey with many records.
  logDebugOptional(...msgs) {
    if (VERBOSE_LOGGING) {
      this.logDebug(...msgs)
    }
  }

  async execute() {
    // Checking records against a large survey can make Postgres pick parallel query plans; parallel
    // workers only help fetching/validating a single record's data, which is already small, so
    // disable them for this job's transaction rather than requiring every deployment to raise its
    // shm-size (see DbUtils.disableParallelQueryForTransaction for why).
    await DbUtils.disableParallelQueryForTransaction(this.tx)

    const { recordUuids } = this.context
    if (Array.isArray(recordUuids) && recordUuids.length === 0) {
      // recordUuids explicitly scopes the check to zero records (e.g. a Collect import that inserted
      // no records) - nothing to check. Without this, an empty array would be treated as "no
      // restriction" below (see Objects.isEmpty in fetchRecordsUuidAndCycle) and check every record.
      return
    }

    this.logDebugOptional('fetching records uuids and cycles...')
    const recordsUuidAndCycle = await RecordManager.fetchRecordsUuidAndCycle(
      { surveyId: this.surveyId, recordUuidsIncluded: recordUuids },
      this.tx
    )

    this.total = A.length(recordsUuidAndCycle)
    this.logDebugOptional(`${this.total} records to check`)

    let index = 0
    for (const { uuid: recordUuid, cycle } of recordsUuidAndCycle) {
      const startTime = Date.now()

      const surveyAndNodeDefs = await this._getOrFetchSurveyAndNodeDefsByCycle(cycle) // NOSONAR

      await this._deleteNodesForDeletedNodeDefsOnce(surveyAndNodeDefs) // NOSONAR

      const { requiresCheck } = surveyAndNodeDefs

      if (requiresCheck) {
        await this._checkRecord({ surveyAndNodeDefs, recordUuid }) // NOSONAR
      }

      this.logDebugOptional(
        `record ${index + 1}/${this.total} (uuid=${recordUuid}, cycle=${cycle}) checked in ${Date.now() - startTime}ms (requiresCheck=${requiresCheck})`
      )

      index++
      this.incrementProcessedItems()
    }
  }

  _cleanSurveysCache(cycleToKeep) {
    const cycles = Object.keys(this.surveyAndNodeDefsByCycle)
    for (const cycleInCache of cycles) {
      if (cycleInCache !== cycleToKeep) {
        delete this.surveyAndNodeDefsByCycle[cycleInCache]
      }
    }
  }

  async _getOrFetchSurveyAndNodeDefsByCycle(cycle) {
    this._cleanSurveysCache(cycle)
    let result = this.surveyAndNodeDefsByCycle[cycle]
    if (!result) {
      result = await this._fetchSurveyAndNodeDefsByCycle(cycle)
      this.surveyAndNodeDefsByCycle[cycle] = result
    }
    return result
  }

  async _fetchSurveyAndNodeDefsByCycle(cycle) {
    const { context, surveyId, tx } = this
    const { cleanupRecords, skipDataUpdate, recordUuids } = context
    // recordUuids scopes the check to a specific set of records (e.g. just imported from Collect) and,
    // like cleanupRecords, forces every node def to be checked for those records rather than just the
    // ones added since last publish - a Collect-imported record can be missing nodes for node defs
    // that are already published (they just have no counterpart in the Collect survey/data).
    const forceFullCheck = cleanupRecords || Array.isArray(recordUuids)

    // 1. fetch survey
    // backup: true keeps propsAdvancedDraft separate from propsAdvanced (rather than merging and
    // discarding it), which _classifyNodeDefs needs to detect an enumeratingItemsExpression/
    // itemsFilter change - see NodeDef.hasValueAffectingAdvancedPropsDraft.
    this.logDebugOptional(`fetching survey for cycle ${cycle}...`)
    const survey = await SurveyManager.fetchSurveyAndNodeDefsBySurveyId(
      { surveyId, cycle, draft: true, advanced: true, backup: true, includeDeleted: true },
      tx
    )

    // 2. determine new, updated or deleted node defs
    const {
      nodeDefAddedUuids,
      nodeDefUpdatedUuids,
      nodeDefValidationUpdatedUuids,
      nodeDefDeletedUuids,
      nodeDefRequiredIfUpdatedUuids,
    } = this._classifyNodeDefs(Survey.getNodeDefsArray(survey))

    // 2b. determine node defs affected by a category/taxonomy extra prop change (definition or
    // item/taxon value) - these don't have their own advanced props draft flag set (their own props
    // didn't change), so they can't be caught by _classifyNodeDefs; found separately via a
    // survey-wide category/taxonomy diff instead. See NodeDef.referencesCategoryExtraProp/
    // referencesTaxonomyExtraProp and findNodeDefUuidsAffectedByCategoryOrTaxonomyExtraPropChanges.
    const { valueAffectedNodeDefUuids, validationAffectedNodeDefUuids } =
      await findNodeDefUuidsAffectedByCategoryOrTaxonomyExtraPropChanges({ surveyId, survey }, tx)

    this._mergeCategoryOrTaxonomyAffectedNodeDefs({
      nodeDefAddedUuids,
      nodeDefUpdatedUuids,
      nodeDefValidationUpdatedUuids,
      nodeDefDeletedUuids,
      valueAffectedNodeDefUuids,
      validationAffectedNodeDefUuids,
    })

    // skipDataUpdate: the user explicitly chose to publish without recalculating values already
    // stored in existing records (this is exactly the risk surfaced by
    // checkPublishRecordValuesUpdateWarning/nodeDefUpdatedUuids) - clear that bucket so
    // _checkRecord leaves those values untouched. Added/deleted/validation-only-changed node defs
    // are unaffected: inserting missing nodes, deleting nodes for removed defs and re-validating
    // aren't a "data update", they're required for the record to stay consistent with the schema.
    if (skipDataUpdate) {
      nodeDefUpdatedUuids.length = 0
    }

    const requiresCheck =
      forceFullCheck ||
      nodeDefAddedUuids.length +
        nodeDefUpdatedUuids.length +
        nodeDefValidationUpdatedUuids.length +
        nodeDefDeletedUuids.length +
        nodeDefRequiredIfUpdatedUuids.length >
        0

    const result = {
      survey,
      nodeDefAddedUuids,
      nodeDefUpdatedUuids,
      nodeDefValidationUpdatedUuids,
      nodeDefDeletedUuids,
      nodeDefRequiredIfUpdatedUuids,
      requiresCheck,
      forceFullCheck,
      nodesForDeletedNodeDefsDeleted: false,
    }

    if (requiresCheck) {
      await this._fetchSurveyRefDataInto({ result, cycle })
    }

    return result
  }

  // Classifies each node def into exactly one of: added (new draft def), updated (existing def with a
  // value-affecting advanced prop change) or validationUpdated (existing def with only a validations
  // change), or collects it as deleted - leaving it out of all four buckets if nothing about it
  // changed. Validations-only changes are kept out of "updated" on purpose: only applicable/default
  // values/file name/enumerating items/items filter changes can affect a stored node value (and, for
  // code attributes, cascade into clearing dependent code attribute values) - folding a
  // validations-only change (e.g. just editing a validation message) into that same bucket was wiping
  // dependent code attribute values on every publish, even though the parent attribute's value never
  // changed.
  _classifyNodeDefs(nodeDefs) {
    const nodeDefAddedUuids = []
    const nodeDefUpdatedUuids = []
    const nodeDefValidationUpdatedUuids = []
    const nodeDefDeletedUuids = []
    // published node defs whose "required if" condition changed: their "required if" flags must be recomputed
    const nodeDefRequiredIfUpdatedUuids: ArenaUuid[] = []

    for (const def of nodeDefs) {
      const nodeDefUuid = NodeDef.getUuid(def)
      if (NodeDef.isDeleted(def)) {
        nodeDefDeletedUuids.push(nodeDefUuid)
      } else if (!NodeDef.isPublished(def)) {
        // New node def
        nodeDefAddedUuids.push(nodeDefUuid)
      } else if (NodeDef.hasAdvancedPropsDraft(def) && NodeDef.hasValueAffectingAdvancedPropsDraft(def)) {
        // Already existing node def but applicable, default values, file name expression,
        // enumerating items expression or items filter have been updated
        nodeDefUpdatedUuids.push(nodeDefUuid)
      } else if (NodeDef.hasAdvancedPropsDraft(def) && NodeDef.hasAdvancedPropsValidationsDraft(def)) {
        // Already existing node def but only validations have been updated
        nodeDefValidationUpdatedUuids.push(nodeDefUuid)
      }
      if (!NodeDef.isDeleted(def) && NodeDef.isPublished(def) && NodeDef.hasRequiredIfDraftChanged(def)) {
        nodeDefRequiredIfUpdatedUuids.push(nodeDefUuid)
      }
    }

    return {
      nodeDefAddedUuids,
      nodeDefUpdatedUuids,
      nodeDefValidationUpdatedUuids,
      nodeDefDeletedUuids,
      nodeDefRequiredIfUpdatedUuids,
    }
  }

  // Folds category/taxonomy-extra-prop-affected node defs into the buckets from _classifyNodeDefs, in
  // place, skipping any uuid already accounted for there: one already added/updated/deleted for its
  // own reasons doesn't need a second, redundant "updated" entry, and one already flagged
  // validation-updated doesn't need a duplicate either.
  _mergeCategoryOrTaxonomyAffectedNodeDefs({
    nodeDefAddedUuids,
    nodeDefUpdatedUuids,
    nodeDefValidationUpdatedUuids,
    nodeDefDeletedUuids,
    valueAffectedNodeDefUuids,
    validationAffectedNodeDefUuids,
  }) {
    const nodeDefUpdatedOrAddedOrDeletedUuids = new Set([
      ...nodeDefUpdatedUuids,
      ...nodeDefAddedUuids,
      ...nodeDefDeletedUuids,
    ])
    for (const nodeDefUuid of valueAffectedNodeDefUuids) {
      if (!nodeDefUpdatedOrAddedOrDeletedUuids.has(nodeDefUuid)) {
        nodeDefUpdatedUuids.push(nodeDefUuid)
        nodeDefUpdatedOrAddedOrDeletedUuids.add(nodeDefUuid)
      }
    }

    const nodeDefValidationUpdatedUuidsSet = new Set(nodeDefValidationUpdatedUuids)
    for (const nodeDefUuid of validationAffectedNodeDefUuids) {
      if (!nodeDefUpdatedOrAddedOrDeletedUuids.has(nodeDefUuid) && !nodeDefValidationUpdatedUuidsSet.has(nodeDefUuid)) {
        nodeDefValidationUpdatedUuids.push(nodeDefUuid)
      }
    }
  }

  // Refetches the survey together with reference data (needed later for record validation) and
  // computes the full non-deleted node def uuid list (needed for cleanupRecords), writing both onto
  // `result` in place.
  async _fetchSurveyRefDataInto({ result, cycle }) {
    const { surveyId, tx } = this
    this.logDebugOptional('survey has been updated: record check necessary; fetching survey and ref data...')
    const survey = await SurveyManager.fetchSurveyAndNodeDefsAndRefDataBySurveyId(
      { surveyId, cycle, draft: true, advanced: true, includeDeleted: true },
      tx
    )
    result.survey = survey

    const allNotDeletedNodeDefs = Survey.getNodeDefsArray(survey).filter((def) => !NodeDef.isDeleted(def))
    result.allNotDeletedNodeDefUuids = allNotDeletedNodeDefs.map(NodeDef.getUuid)
    this.logDebugOptional('survey with ref data fetched')
  }

  // Deletes nodes belonging to deleted node defs once per cycle: the delete is survey-wide (not
  // scoped to a single record - see RecordManager.deleteNodesByNodeDefUuids), so running it again
  // for every one of potentially thousands of records would repeat the same full-table delete over
  // and over for no additional effect. The `nodesForDeletedNodeDefsDeleted` flag on the cached
  // surveyAndNodeDefs (shared across all records of the same cycle) guards that. Each record's own
  // check reflects this locally, from its own already-loaded nodes, rather than from anything
  // returned here (on a large survey this delete can match millions of rows - see
  // RecordManager.deleteNodesByNodeDefUuids for why we don't pull those back into memory).
  // One node def at a time (rather than a single IN (...) delete for all of them) so a failure or
  // a memory spike can be pinned to the specific node def responsible, from the logs.
  async _deleteNodesForDeletedNodeDefsOnce(surveyAndNodeDefs) {
    const { nodeDefDeletedUuids, nodesForDeletedNodeDefsDeleted } = surveyAndNodeDefs
    if (nodesForDeletedNodeDefsDeleted) return

    const { surveyId, tx } = this
    for (const nodeDefDeletedUuid of nodeDefDeletedUuids) {
      this.logDebugOptional(`deleting nodes for removed node def ${nodeDefDeletedUuid}...`)
      const deletedCount = /* NOSONAR */ await RecordManager.deleteNodesByNodeDefUuids(
        { user: this.user, surveyId, nodeDefUuids: [nodeDefDeletedUuid] },
        tx
      )
      this.logDebugOptional(`${deletedCount} nodes deleted for node def ${nodeDefDeletedUuid}`)
    }
    surveyAndNodeDefs.nodesForDeletedNodeDefsDeleted = true
  }

  async _checkRecord({ surveyAndNodeDefs, recordUuid }) {
    const { surveyId, user, tx } = this
    const {
      survey,
      nodeDefAddedUuids,
      nodeDefUpdatedUuids,
      nodeDefValidationUpdatedUuids,
      nodeDefDeletedUuids,
      nodeDefRequiredIfUpdatedUuids,
      allNotDeletedNodeDefUuids,
      forceFullCheck,
    } = surveyAndNodeDefs

    this.logDebugOptional(`checking record ${recordUuid}`)

    // 1. fetch record and nodes. Nodes belonging to deleted node defs are already gone at this point:
    // the survey-wide delete for this cycle ran earlier in the same transaction (see
    // _deleteNodesForDeletedNodeDefsOnce), and this fetch sees that transaction's own writes, so
    // there's nothing left here to additionally remove for nodeDefDeletedUuids.
    let record = await RecordManager.fetchRecordAndNodesByUuid(
      { surveyId, recordUuid, includeSurveyUuid: false, includeRecordUuid: false },
      tx
    )

    this.logDebugOptional(`record fetched (${Object.keys(Record.getNodes(record) ?? {}).length} nodes)`)

    const nodesInsertedByUuid = {}
    const allUpdatedNodesByUuid: { [nodeUuid: ArenaUuid]: ArenaRecordNode } = {}

    // 3. insert missing nodes
    const nodeDefToCheckForMissingNodesUuids = forceFullCheck ? allNotDeletedNodeDefUuids : nodeDefAddedUuids
    if (nodeDefToCheckForMissingNodesUuids.length > 0) {
      this.logDebugOptional(`inserting missing nodes with node def uuids ${nodeDefToCheckForMissingNodesUuids}`)
      const { record: recordUpdateInsert, nodes: nodesUpdatedMissing = {} } = await this._insertMissingSingleNodes({
        survey,
        nodeDefUuids: nodeDefToCheckForMissingNodesUuids,
        record,
        sideEffect: true,
      })
      record = recordUpdateInsert || record
      Object.assign(nodesInsertedByUuid, nodesUpdatedMissing)
      Object.assign(allUpdatedNodesByUuid, nodesUpdatedMissing)
      this.logDebugOptional('missing nodes inserted')
    }

    // 4. apply default values and recalculate applicability
    const nodeDefAddedOrUpdatedUuidsUnique = new Set<ArenaUuid>(A.concat(nodeDefAddedUuids, nodeDefUpdatedUuids))
    for (const nodeInserted of Object.values(nodesInsertedByUuid)) {
      nodeDefAddedOrUpdatedUuidsUnique.add(Node.getNodeDefUuid(nodeInserted))
    }
    const nodeDefAddedOrUpdatedUuids = Array.from(nodeDefAddedOrUpdatedUuidsUnique)
    if (nodeDefAddedOrUpdatedUuids.length > 0) {
      this.logDebugOptional('applying default values')
      const { record: recordUpdate, nodes: nodesUpdatedDefaultValues = {} } = await _applyDefaultValuesAndApplicability(
        survey,
        nodeDefAddedOrUpdatedUuids,
        record,
        nodesInsertedByUuid,
        tx
      )
      record = recordUpdate || record
      Object.assign(allUpdatedNodesByUuid, nodesUpdatedDefaultValues)
      this.logDebugOptional('default values applied')
    }

    // 4a. recompute the "required if" flags of node defs whose condition changed (new node defs are handled in step 4)
    const nodeDefRequiredIfToUpdateUuids = forceFullCheck
      ? _getRequiredIfNodeDefUuids({ survey, nodeDefUuids: allNotDeletedNodeDefUuids })
      : nodeDefRequiredIfUpdatedUuids
    if (nodeDefRequiredIfToUpdateUuids.length > 0) {
      this.logDebugOptional('updating "required if" flags')
      const { record: recordUpdateRequired, nodes: nodesUpdatedRequired = {} }: RecordUpdateResult =
        await RecordManager.updateRequiredFlags({
          user,
          survey,
          record,
          nodeDefUuids: nodeDefRequiredIfToUpdateUuids,
          sideEffect: true,
        })
      record = recordUpdateRequired || record
      Object.assign(allUpdatedNodesByUuid, nodesUpdatedRequired)
    }

    // 4b. Persist nodes
    this.logDebugOptional(`persisting ${Object.keys(allUpdatedNodesByUuid).length} nodes`)
    const allUpdatedNodesArray = Object.values(allUpdatedNodesByUuid)
    for (const node of allUpdatedNodesArray) {
      if (Node.isCreated(node)) {
        await this.nodesBatchInserter.addItem(node, tx) // NOSONAR
      } else if (Node.isUpdated(node)) {
        await this.nodesBatchUpdater.addItem(node, tx) // NOSONAR
      }
    }

    // 5. clear record keys validation (record keys validation performed after RDB generation)
    record = _clearRecordKeysValidation(record)

    // 6. validate nodes (also re-validate node defs whose validations alone changed, even though their
    // values were not recomputed above)
    const nodeDefToValidateUuidsUnique = new Set([
      ...nodeDefAddedOrUpdatedUuids,
      ...nodeDefValidationUpdatedUuids,
      ...nodeDefRequiredIfToUpdateUuids,
    ])
    const nodeDefAddedOrUpdatedOrValidationUpdatedUuids = Array.from(nodeDefToValidateUuidsUnique)
    if (
      forceFullCheck ||
      !A.isEmpty(nodeDefAddedOrUpdatedOrValidationUpdatedUuids) ||
      !A.isEmpty(nodeDefDeletedUuids) ||
      !A.isEmpty(allUpdatedNodesByUuid)
    ) {
      const nodeDefUuidsToValidate = forceFullCheck
        ? allNotDeletedNodeDefUuids
        : nodeDefAddedOrUpdatedOrValidationUpdatedUuids
      this.logDebugOptional(`validating record ${recordUuid} (${nodeDefUuidsToValidate.length} node defs)`)
      await _validateNodes(
        {
          user,
          survey,
          nodeDefUuids: nodeDefUuidsToValidate,
          record,
          nodes: allUpdatedNodesByUuid,
        },
        this.tx
      )
    }
    this.logDebugOptional('record check complete')
  }

  // Inserts all the missing single nodes in the specified records having the node def in the specified ones.
  // Returns an indexed object with all the inserted nodes.
  async _insertMissingSingleNodes({ survey, nodeDefUuids, record, sideEffect = false }) {
    const nodesUpdated = {}
    let recordUpdated = { ...record }
    for (const nodeDefUuid of nodeDefUuids) {
      const nodeDef = Survey.getNodeDefByUuid(nodeDefUuid)(survey)
      const parentNodeDefUuid = NodeDef.getParentUuid(nodeDef)
      const parentNodes = Record.getNodesByDefUuid(parentNodeDefUuid)(recordUpdated)
      for (const parentNode of parentNodes) {
        const { record: recordUpdatedNodeInsert, nodes } = /* NOSONAR */ await _insertMissingSingleNode({
          survey,
          childDef: nodeDef,
          record: recordUpdated,
          parentNode,
          user: this.user,
          tx: this.tx,
          sideEffect,
        })
        Object.assign(nodesUpdated, nodes)
        recordUpdated = recordUpdatedNodeInsert || recordUpdated
      }
    }
    return { record: recordUpdated, nodes: nodesUpdated }
  }

  async nodesBatchInsertHandler(nodesArray, tx) {
    const { user, surveyId } = this
    await RecordManager.insertNodesInBatch({ user, surveyId, nodes: nodesArray }, tx)
  }

  async nodesBatchUpdateHandler(nodesArray, tx) {
    const { user, surveyId } = this
    await RecordManager.updateNodes({ user, surveyId, nodes: nodesArray }, tx)
  }

  async beforeSuccess() {
    super.beforeSuccess()
    await this.nodesBatchInserter.flush(this.tx)
    await this.nodesBatchUpdater.flush(this.tx)
  }
}

// Inserts a missing single node in a specified parent node.
// Returns an indexed object with all the inserted nodes.
// result of a record update: the updated record and nodes
type RecordUpdateResult = { record?: ArenaRecord; nodes?: { [nodeUuid: ArenaUuid]: ArenaRecordNode } }

const _insertMissingSingleNode = ({
  survey,
  childDef,
  record,
  parentNode,
  user,
  tx,
  sideEffect = false,
}: {
  survey: ArenaSurvey
  childDef: ArenaAnyNodeDef
  record: ArenaRecord
  parentNode: ArenaRecordNode
  user: ArenaUser
  tx: DbClient
  sideEffect?: boolean
}): Promise<RecordUpdateResult> => {
  if (!NodeDef.isSingle(childDef)) {
    // multiple node: don't insert it
    return Promise.resolve({})
  }
  const children = Record.getNodeChildrenByDefUuid(parentNode, NodeDef.getUuid(childDef))(record)
  if (!A.isEmpty(children)) {
    // single node already inserted
    return Promise.resolve({})
  }
  // insert missing single node
  const childNode = Node.newNode(NodeDef.getUuid(childDef), Record.getUuid(record), parentNode)
  return RecordManager.insertNode(
    { user, survey, record, node: childNode, system: true, persistNodes: false, sideEffect },
    tx
  )
}

const _applyDefaultValuesAndApplicability = (
  survey: ArenaSurvey,
  nodeDefUpdatedUuids: ArenaUuid[],
  record: ArenaRecord,
  newNodes: { [nodeUuid: ArenaUuid]: ArenaRecordNode },
  tx: DbClient
): Promise<RecordUpdateResult> => {
  const nodesToUpdate = { ...newNodes }

  // Include nodes associated to updated node defs
  for (const nodeDefUpdatedUuid of nodeDefUpdatedUuids) {
    const nodesToUpdatePartial = Record.getNodesByDefUuid(nodeDefUpdatedUuid)(record)
    for (const nodeUpdated of nodesToUpdatePartial) {
      nodesToUpdate[Node.getUuid(nodeUpdated)] = nodeUpdated
    }
  }

  return RecordManager.updateNodesDependents(
    { survey, record, nodes: nodesToUpdate, persistNodes: false, sideEffect: true },
    tx
  )
}

const _clearRecordKeysValidation = (record: ArenaRecord) => {
  const validationRecord = Record.getValidation(record)

  const validationNodes = Object.values(Validation.getFieldValidations(validationRecord))
  for (const validationNode of validationNodes) {
    Objects.dissocPath({
      obj: validationNode,
      path: [Validation.keys.fields, RecordValidation.keys.recordKeys],
      sideEffect: true,
    })
  }
  return record
}

const _getRequiredIfNodeDefUuids = ({ survey, nodeDefUuids }: { survey: ArenaSurvey; nodeDefUuids: ArenaUuid[] }) =>
  nodeDefUuids.filter((nodeDefUuid) =>
    NodeDefValidations.isRequiredIfDefined(NodeDef.getValidations(Survey.getNodeDefByUuid(nodeDefUuid)(survey)))
  )

const _validateNodes = async (
  {
    user,
    survey,
    nodeDefUuids,
    record,
    nodes,
  }: {
    user: ArenaUser
    survey: ArenaSurvey
    nodeDefUuids: ArenaUuid[]
    record: ArenaRecord
    nodes: { [nodeUuid: ArenaUuid]: ArenaRecordNode }
  },
  tx: DbClient
) => {
  const nodesToValidate = { ...nodes }

  for (const nodeDefUuid of nodeDefUuids) {
    // nodes of new/updated node defs (their validation rules may have changed, e.g. a new validation expression)
    for (const node of Record.getNodesByDefUuid(nodeDefUuid)(record)) {
      nodesToValidate[Node.getUuid(node)] = node
    }
    // parent nodes (needed for min/max count validation)
    const def = Survey.getNodeDefByUuid(nodeDefUuid)(survey)
    const parentNodes = Record.getNodesByDefUuid(NodeDef.getParentUuid(def))(record)
    for (const parentNode of parentNodes) {
      nodesToValidate[Node.getUuid(parentNode)] = parentNode
    }
  }
  // Record keys uniqueness must be validated after RDB generation
  await RecordManager.validateNodesAndPersistValidation({ user, survey, record, nodes: nodesToValidate }, tx)
}
