import {
  type ArenaAnyNodeDef,
  type ArenaChain,
  type ArenaSurvey,
  type ArenaUser,
  ArenaUuid,
  type ArenaValidation,
  Authorizer,
  ChainFactory,
} from '@openforis/arena-core'

import * as ActivityLog from '@common/activityLog/activityLog'
import * as Chain from '@common/analysis/chain'
import { ChainSamplingDesign } from '@common/analysis/chainSamplingDesign'
import { ChainStatisticalAnalysis } from '@common/analysis/chainStatisticalAnalysis'
import * as ChainValidator from '@common/analysis/chainValidator'
import { SamplingNodeDefs } from '@common/analysis/samplingNodeDefs'
import { TableChain } from '@common/model/db'
import * as A from '@core/arena'
import { checkMetaItemNameNotDuplicate } from '@core/survey/metaItemNameValidator'
import * as NodeDef from '@core/survey/nodeDef'
import * as Survey from '@core/survey/survey'
import SystemError from '@core/systemError'
import { UniqueNameGenerator } from '@core/uniqueNameGenerator'
import * as User from '@core/user/user'
import { uuidv4 } from '@core/uuid'
import * as Validation from '@core/validation/validation'
import * as DB from '@server/db'
import type { DbClient } from '@server/db/db'
import * as DbUtils from '@server/db/dbUtils'
import * as ActivityLogRepository from '@server/modules/activityLog/repository/activityLogRepository'
import * as ChainMauFileService from '@server/modules/analysis/service/chainMauFile'
import * as NodeDefManager from '@server/modules/nodeDef/manager/nodeDefManager'
import * as NodeDefService from '@server/modules/nodeDef/service/nodeDefService'
import * as SurveyManager from '@server/modules/survey/manager/surveyManager'
import { markSurveyDraft } from '@server/modules/survey/repository/surveyRepository'
import UnauthorizedError from '@server/utils/unauthorizedError'
import * as ChainRepository from '../../repository/chain'

// ====== CREATE

export const insertChain = (
  { user, surveyId, chain }: { user: ArenaUser; surveyId: number; chain: ArenaChain },
  client: DbClient = DB.client
) =>
  client.tx(async (t) => {
    const chainDb = await ChainRepository.insertChain({ surveyId, chain }, t)
    await ActivityLogRepository.insert(user, surveyId, ActivityLog.type.chainCreate, chainDb, false, t)
    await markSurveyDraft(surveyId, t)
    return chainDb
  })

/**
 * Throws a bad request error if another chain in the survey has the name of the given chain.
 */
export const checkChainNameNotDuplicate = ({ chain, chains }: { chain: ArenaChain; chains: ArenaChain[] }): void =>
  checkMetaItemNameNotDuplicate({
    items: chains,
    getName: Chain.getName,
    name: Chain.getName(chain),
    uuid: Chain.getUuid(chain),
    errorKey: Validation.messageKeys.analysis.nameDuplicate,
  })

export const create = async ({ user, surveyId, name }: { user: ArenaUser; surveyId: number; name: string }) => {
  const [survey, chains] = await Promise.all([
    SurveyManager.fetchSurveyAndNodeDefsBySurveyId({ surveyId, draft: true, advanced: true }),
    ChainRepository.fetchChains({ surveyId }),
  ])
  const surveyInfo = Survey.getSurveyInfo(survey)
  const cycles = Survey.getCycleKeys(surveyInfo)
  const defaultLang = Survey.getDefaultLanguage(surveyInfo)

  let chain = Chain.assocName(name)(ChainFactory.createInstance({ cycles }))

  checkChainNameNotDuplicate({ chain, chains })

  const validation = await ChainValidator.validateChain({ chain, chains, defaultLang, survey })

  chain = Chain.assocValidation(validation)(chain as Record<string, any>)

  return insertChain({ surveyId, user, chain })
}

// ====== READ
export const { countChains, fetchChains, fetchChain } = ChainRepository

// ====== UPDATE
export const { updateChain } = ChainRepository

export const updateChainValidation = (
  { surveyId, chainUuid, validation }: { surveyId: number; chainUuid: ArenaUuid; validation: ArenaValidation },
  client: DbClient = DB.client
) =>
  ChainRepository.updateChain(
    { surveyId, chainUuid, fields: { [TableChain.columnSet.validation]: validation } },
    client
  )

export const updateChainStatusExec = ({
  user,
  surveyId,
  chainUuid,
  statusExec,
}: {
  user: ArenaUser
  surveyId: number
  chainUuid: ArenaUuid
  statusExec: string
}) =>
  DB.client.tx((tx) => {
    const queryFns: (() => Promise<unknown>)[] = [
      () =>
        ChainRepository.updateChain(
          { surveyId, chainUuid, fields: { [TableChain.columnSet.statusExec]: statusExec }, dateExecuted: true },
          tx
        ),
    ]
    if (statusExec === Chain.statusExec.success) {
      const type = ActivityLog.type.chainStatusExecSuccess
      const content = { [ActivityLog.keysContent.uuid]: chainUuid }
      queryFns.push(() => ActivityLogRepository.insert(user, surveyId, type, content, false, tx))
    }

    return DbUtils.runQueries(tx, queryFns)
  })

// ====== MIGRATION

export { migrateChainNames } from './chainNameMigration'
export { migrateSamplingDesignPhaseProps } from './chainSamplingDesignMigration'

const _updateChain = (
  { user, surveyId, chain, chainDb }: { user: ArenaUser; surveyId: number; chain: ArenaChain; chainDb: ArenaChain },
  client: DbClient
) => {
  const chainUuid = Chain.getUuid(chain)
  const propsToUpdate = Chain.getPropsDiff(chain)(chainDb)
  // activity log for each updated prop
  const queryFns = Object.entries(propsToUpdate).map(([key, value]) => () => {
    const content = { [ActivityLog.keysContent.uuid]: chainUuid, key, value }
    const type = ActivityLog.type.chainPropUpdate
    return ActivityLogRepository.insert(user, surveyId, type, content, false, client)
  })
  // chain props and validation update
  const fields = {
    [TableChain.columnSet.props]: propsToUpdate,
    [TableChain.columnSet.validation]: Chain.getValidation(chain),
  }
  const params = { surveyId, chainUuid, dateModified: true, fields }
  queryFns.push(() => ChainRepository.updateChain(params, client))

  return DbUtils.runQueries(client, queryFns)
}

// ====== PERSIST
/**
 * @deprecated
 */
export const persistChain = async (
  { user, surveyId, chain }: { user: ArenaUser; surveyId: number; chain: ArenaChain },
  client: DbClient
) => {
  const chainDb = await ChainRepository.fetchChain({ surveyId, chainUuid: Chain.getUuid(chain) }, client)
  return !A.isEmpty(chainDb)
    ? _updateChain({ user, surveyId, chain, chainDb }, client)
    : insertChain({ user, surveyId, chain }, client)
}

// ====== DELETE

export const _deleteChain = async (
  { user, surveyId, chainUuid }: { user: ArenaUser; surveyId: number; chainUuid: ArenaUuid },
  client: DbClient = DB.client
) => {
  const deletedChain = await ChainRepository.deleteChain({ surveyId, chainUuid }, client)
  const deletedChainUuid = Chain.getUuid(deletedChain)
  const survey = await SurveyManager.fetchSurveyAndNodeDefsBySurveyId(
    { surveyId, draft: true, advanced: true, includeAnalysis: true },
    client
  )

  const nodeDefsUuidsInDeleteChains = Survey.getNodeDefsArray(survey)
    .filter((_nodeDef) => deletedChainUuid === NodeDef.getChainUuid(_nodeDef))
    .map(NodeDef.getUuid)

  await NodeDefService.markNodeDefsDeleted({ user, surveyId, nodeDefUuids: nodeDefsUuidsInDeleteChains }, client)

  await ChainMauFileService.deleteChainMauFile({ surveyId, chainUuid: deletedChainUuid }, client)

  return deletedChain
}

export const deleteChain = (
  { user, surveyId, chainUuid }: { user: ArenaUser; surveyId: number; chainUuid: ArenaUuid },
  client: DbClient = DB.client
) =>
  client.tx(async (tx) => {
    const deletedChain = await _deleteChain({ user, surveyId, chainUuid }, tx)

    const content = {
      [ActivityLog.keysContent.uuid]: chainUuid,
      [ActivityLog.keysContent.labels]: Chain.getLabels(deletedChain),
    }
    return DbUtils.runQueries(tx, [
      () => ActivityLogRepository.insert(user, surveyId, ActivityLog.type.chainDelete, content, false, tx),
      () => markSurveyDraft(surveyId, tx),
    ])
  })

// ====== CLONE FROM SURVEY

/**
 * Remaps nodeDef UUID from source survey to target survey by node name.
 * Returns undefined when the nodeDef cannot be found in the target.
 * @param {object} params - Parameters.
 * @param {string} params.uuid - NodeDef UUID in the source survey.
 * @returns {string|undefined} Corresponding UUID in the target survey, or undefined.
 */
const _remapNodeDefUuid = ({
  uuid,
  sourceSurvey,
  targetSurvey,
}: {
  uuid: ArenaUuid
  sourceSurvey: ArenaSurvey
  targetSurvey: ArenaSurvey
}) => {
  if (!uuid) return undefined
  const sourceNodeDef = Survey.getNodeDefByUuid(uuid)(sourceSurvey)
  if (!sourceNodeDef) return undefined
  const targetNodeDef = Survey.findNodeDefByName(NodeDef.getName(sourceNodeDef))(targetSurvey)
  return targetNodeDef ? NodeDef.getUuid(targetNodeDef) : undefined
}

/**
 * Sanitizes chain props before inserting into a different survey.
 * Remaps nodeDef UUIDs by name where possible, clears category UUIDs and
 * selected record UUIDs that are meaningless outside the source survey.
 * @param {object} params - Parameters.
 * @param {object} params.sourceChain - The chain being cloned.
 * @param {object} params.sourceSurvey - Survey the chain belongs to.
 * @param {object} params.targetSurvey - Survey receiving the clone.
 * @returns {object} Sanitized props object safe to insert into the target survey.
 */
const _sanitizeChainPropsForClone = ({
  sourceChain,
  sourceSurvey,
  targetSurvey,
}: {
  sourceChain: ArenaChain
  sourceSurvey: ArenaSurvey
  targetSurvey: ArenaSurvey
}) => {
  const remap = (uuid) => _remapNodeDefUuid({ uuid, sourceSurvey, targetSurvey })

  const sourceSamplingDesign = Chain.getSamplingDesign(sourceChain)
  const sanitizedSamplingDesign = Object.fromEntries(
    Object.entries({
      ...sourceSamplingDesign,
      // Remap nodeDef UUIDs by name; undefined entries are filtered below
      [ChainSamplingDesign.keysProps.baseUnitNodeDefUuid]: remap(
        ChainSamplingDesign.getBaseUnitNodeDefUuid(sourceSamplingDesign)
      ),
      [ChainSamplingDesign.keysProps.clusteringNodeDefUuid]: remap(
        ChainSamplingDesign.getClusteringNodeDefUuid(sourceSamplingDesign)
      ),
      [ChainSamplingDesign.keysProps.stratumNodeDefUuid]: remap(
        ChainSamplingDesign.getStratumNodeDefUuid(sourceSamplingDesign)
      ),
      [ChainSamplingDesign.keysProps.postStratificationAttributeDefUuid]: remap(
        ChainSamplingDesign.getPostStratificationAttributeDefUuid(sourceSamplingDesign)
      ),
      [ChainSamplingDesign.keysProps.phase2JoinEntityUuid]: remap(
        ChainSamplingDesign.getPhase2JoinEntityUuid(sourceSamplingDesign)
      ),
      [ChainSamplingDesign.keysProps.phase2JoinAttribute]: remap(
        ChainSamplingDesign.getPhase2JoinAttribute(sourceSamplingDesign)
      ),
      // Category UUIDs are survey-specific and cannot be remapped; clear them, and the join
      // attribute that only makes sense in the context of that category
      [ChainSamplingDesign.keysProps.phase1CategoryUuid]: undefined,
      [ChainSamplingDesign.keysProps.phase1JoinAttribute]: undefined,
      [ChainSamplingDesign.keysProps.reportingDataCategoryUuid]: undefined,
      [ChainSamplingDesign.keysProps.reportingDataAttributeDefsByLevelUuid]: undefined,
    }).filter(([, v]) => v !== undefined)
  )

  const sourceStatisticalAnalysis = Chain.getStatisticalAnalysis(sourceChain)
  const sanitizedStatisticalAnalysis = Object.fromEntries(
    Object.entries({
      ...sourceStatisticalAnalysis,
      [ChainStatisticalAnalysis.keys.entityDefUuid]: remap(
        ChainStatisticalAnalysis.getEntityDefUuid(sourceStatisticalAnalysis)
      ),
      [ChainStatisticalAnalysis.keys.dimensionUuids]: ChainStatisticalAnalysis.getDimensionUuids(
        sourceStatisticalAnalysis
      )
        .map(remap)
        .filter(Boolean),
    }).filter(([, v]) => v !== undefined)
  )

  return Object.fromEntries(
    Object.entries({
      ...Chain.getProps(sourceChain),
      [Chain.keysProps.samplingDesign]: sanitizedSamplingDesign,
      [Chain.keysProps.statisticalAnalysis]: sanitizedStatisticalAnalysis,
      // Selected record UUIDs are meaningless in the target survey
      [Chain.keysProps.submitOnlySelectedRecordsIntoR]: undefined,
      [Chain.keysProps.selectedRecordUuids]: undefined,
    }).filter(([, v]) => v !== undefined)
  )
}

/**
 * Returns the analysis node defs to clone with a chain, including the plot area node defs it depends on:
 * there is only one per entity, even when it's used by more chains, and it belongs to only one of them.
 * @param {object} params - Parameters.
 * @param {object} params.sourceSurvey - Survey the chain belongs to.
 * @param {string} params.sourceChainUuid - Uuid of the chain being cloned.
 * @returns {Array<object>} The analysis node defs to clone.
 */
const _getNodeDefsToClone = ({
  sourceSurvey,
  sourceChainUuid,
}: {
  sourceSurvey: ArenaSurvey
  sourceChainUuid: ArenaUuid
}) => {
  const analysisNodeDefs = Survey.getNodeDefsArray(sourceSurvey).filter(NodeDef.isAnalysis)
  const chainNodeDefs = analysisNodeDefs.filter((nd) => NodeDef.getChainUuid(nd) === sourceChainUuid)
  const areaBasedEntityUuids = new Set(
    chainNodeDefs
      .filter((nd) => NodeDef.isAreaBasedEstimatedOf(nd) && NodeDef.isActive(nd))
      .map((nd) => NodeDef.getParentUuid(nd))
  )
  const plotAreaNodeDefsOfOtherChains = analysisNodeDefs.filter(
    (nd) =>
      NodeDef.getChainUuid(nd) !== sourceChainUuid &&
      areaBasedEntityUuids.has(NodeDef.getParentUuid(nd)) &&
      SamplingNodeDefs.isEntityAreaNodeDef({ nodeDef: nd, nodeDefParent: Survey.getNodeDefParent(nd)(sourceSurvey) })
  )
  return [...chainNodeDefs, ...plotAreaNodeDefsOfOtherChains]
}

/**
 * Makes cloned area based estimates refer to the cloned attributes instead of the ones in the source survey.
 * @param {object} params - Parameters.
 * @param {Array<object>} params.clonedNodeDefs - The cloned node defs, in the same order as the source ones.
 * @returns {Array<object>} The cloned node defs with the references updated.
 */
const _remapAreaBasedEstimatedOf = ({
  sourceNodeDefs,
  clonedNodeDefs,
}: {
  sourceNodeDefs: ArenaAnyNodeDef[]
  clonedNodeDefs: ArenaAnyNodeDef[]
}) => {
  const clonedUuidBySourceUuid = Object.fromEntries(
    sourceNodeDefs.map((nd, index) => [NodeDef.getUuid(nd), NodeDef.getUuid(clonedNodeDefs[index])])
  )
  return clonedNodeDefs.map((nd) =>
    NodeDef.isAreaBasedEstimatedOf(nd)
      ? NodeDef.mergePropsAdvanced({
          [NodeDef.keysPropsAdvanced.areaBasedEstimatedOf]: clonedUuidBySourceUuid[NodeDef.getAreaBasedEstimatedOf(nd)],
        })(nd)
      : nd
  )
}

// ====== READ - Chains available to clone from another survey

/**
 * Checks that the given user is allowed to view the source survey used as a chain-clone source
 * (a survey they have access to, or a published template, per
 * `Authorizer.canViewSurveyOrPublishedTemplate`). Throws when the check fails.
 * @param {object} params - Parameters.
 * @param {object} params.user - User requesting to view the source survey.
 * @param {number} params.sourceSurveyId - Id of the survey to be used as a chain-clone source.
 * @returns {Promise<void>} Resolves when the user is authorized.
 * @throws {UnauthorizedError} If the user cannot view the source survey.
 */
const _checkCanViewSourceSurveyForClone = async ({
  user,
  sourceSurveyId,
}: {
  user: ArenaUser
  sourceSurveyId: number
}) => {
  const sourceSurveyInfo = await SurveyManager.fetchSurveyById({ surveyId: sourceSurveyId })
  if (!Authorizer.canViewSurveyOrPublishedTemplate(user, sourceSurveyInfo)) {
    throw new UnauthorizedError(User.getName(user))
  }
}

/**
 * Fetches the chains of a survey to be offered as clone sources, after checking that the user is
 * allowed to view that source survey (own survey, membership survey, or published template).
 * @param {object} params - Parameters.
 * @param {object} params.user - User requesting the list of chains.
 * @param {number} params.sourceSurveyId - Id of the source survey to fetch chains from.
 * @returns {Promise<Array<object>>} The chains belonging to the source survey.
 * @throws {UnauthorizedError} If the user is not allowed to view the source survey.
 */
export const fetchChainsForCloneFromSurvey = async ({
  user,
  sourceSurveyId,
}: {
  user: ArenaUser
  sourceSurveyId: number
}) => {
  await _checkCanViewSourceSurveyForClone({ user, sourceSurveyId })
  return fetchChains({ surveyId: sourceSurveyId })
}

/**
 * Fetches the distinct names of the entities holding analysis attributes of a source chain, after
 * checking that the user is allowed to view the source survey (own survey, membership survey, or
 * published template). Used to check entity compatibility with a target survey before cloning.
 * @param {object} params - Parameters.
 * @param {object} params.user - User requesting the entity names.
 * @param {number} params.sourceSurveyId - Id of the source survey the chain belongs to.
 * @param {string} params.sourceChainUuid - Uuid of the source chain to inspect.
 * @returns {Promise<Array<string>>} Distinct entity names holding analysis attributes of the chain.
 * @throws {UnauthorizedError} If the user is not allowed to view the source survey.
 */
export const fetchChainSourceEntityNames = async ({
  user,
  sourceSurveyId,
  sourceChainUuid,
}: {
  user: ArenaUser
  sourceSurveyId: number
  sourceChainUuid: ArenaUuid
}) => {
  await _checkCanViewSourceSurveyForClone({ user, sourceSurveyId })

  const sourceSurvey = await SurveyManager.fetchSurveyAndNodeDefsBySurveyId({
    surveyId: sourceSurveyId,
    draft: true,
    advanced: true,
    includeAnalysis: true,
  })
  const sourceAnalysisNodeDefs = Survey.getNodeDefsArray(sourceSurvey).filter(
    (nd) => NodeDef.isAnalysis(nd) && NodeDef.getChainUuid(nd) === sourceChainUuid
  )
  const entityNames = []
  sourceAnalysisNodeDefs.forEach((nd) => {
    const parentEntity = Survey.getNodeDefByUuid(NodeDef.getParentUuid(nd))(sourceSurvey)
    if (parentEntity) {
      const name = NodeDef.getName(parentEntity)
      if (!entityNames.includes(name)) entityNames.push(name)
    }
  })
  return entityNames
}

export const cloneChainFromSurvey = async (
  {
    user,
    surveyId,
    sourceSurveyId,
    sourceChainUuid,
    skipMissingEntityAttributes = false,
  }: {
    user: ArenaUser
    surveyId: number
    sourceSurveyId: number
    sourceChainUuid: ArenaUuid
    skipMissingEntityAttributes?: boolean
  },
  client: DbClient = DB.client
) => {
  await _checkCanViewSourceSurveyForClone({ user, sourceSurveyId })

  return client.tx(async (tx) => {
    const fetchSurveyFull = (sid) =>
      SurveyManager.fetchSurveyAndNodeDefsBySurveyId(
        { surveyId: sid, draft: true, advanced: true, includeAnalysis: true },
        tx
      )

    const [sourceSurvey, targetSurvey] = await Promise.all([fetchSurveyFull(sourceSurveyId), fetchSurveyFull(surveyId)])

    const sourceChain = await ChainRepository.fetchChain(
      { surveyId: sourceSurveyId, chainUuid: sourceChainUuid, includeScript: true },
      tx
    )
    const targetChains = await ChainRepository.fetchChains({ surveyId }, tx)

    if (!sourceChain) {
      throw new SystemError('chainNotFound', { chainUuid: sourceChainUuid })
    }

    const sourceAnalysisNodeDefs = _getNodeDefsToClone({ sourceSurvey, sourceChainUuid })

    // Build map of entity name → nodeDef for the target survey.
    const targetEntityByName = {}
    Survey.getNodeDefsArray(targetSurvey)
      .filter(NodeDef.isEntity)
      .forEach((nd) => {
        targetEntityByName[NodeDef.getName(nd)] = nd
      })

    // Validate: every entity that holds a source analysis attribute must exist in target survey by name.
    const missingEntityNames = []
    for (const nd of sourceAnalysisNodeDefs) {
      const parentUuid = NodeDef.getParentUuid(nd)
      const parentEntity = parentUuid ? Survey.getNodeDefByUuid(parentUuid)(sourceSurvey) : null
      if (!parentEntity) {
        throw new Error(`cloneChainFromSurvey: parent entity not found in source survey (parentUuid=${parentUuid})`)
      }
      const parentName = NodeDef.getName(parentEntity)
      if (!targetEntityByName[parentName] && !missingEntityNames.includes(parentName)) {
        missingEntityNames.push(parentName)
      }
    }
    if (missingEntityNames.length > 0 && !skipMissingEntityAttributes) {
      throw new SystemError('analysis:chainView.cloneFromAnotherSurveyDialog.missingEntities', {
        entities: missingEntityNames.join(', '),
      })
    }

    // When skipping, drop analysis attributes whose parent entity is missing in the target survey.
    const clonableAnalysisNodeDefs = sourceAnalysisNodeDefs.filter((nd) => {
      const parentEntity = Survey.getNodeDefByUuid(NodeDef.getParentUuid(nd))(sourceSurvey)
      const parentName = NodeDef.getName(parentEntity)
      return !missingEntityNames.includes(parentName)
    })

    // Create new chain with a new UUID, copying props from source with UUID references sanitized.
    // the target survey can have a chain with the same name: add a suffix to it
    const name = Chain.generateUniqueName({
      startingName: Chain.getName(sourceChain),
      existingNames: new Set(targetChains.map(Chain.getName)),
    })
    const newChain = Chain.assocName(name)({
      [Chain.keys.uuid]: uuidv4(),
      [Chain.keys.props]: _sanitizeChainPropsForClone({ sourceChain, sourceSurvey, targetSurvey }),
    })
    const insertedChain = await ChainRepository.insertChainFull(
      {
        surveyId,
        chain: newChain,
        scriptCommon: Chain.getScriptCommon(sourceChain),
        scriptEnd: Chain.getScriptEnd(sourceChain),
      },
      tx
    )

    const newChainUuid = Chain.getUuid(insertedChain)

    // Clone analysis node defs, remapping parent entity to target survey and updating chainUuid.
    const usedNames = new Set(Survey.getNodeDefsArray(targetSurvey).map(NodeDef.getName))
    const clonedNodeDefs = clonableAnalysisNodeDefs.map((nd) => {
      const sourceParentName = NodeDef.getName(Survey.getNodeDefByUuid(NodeDef.getParentUuid(nd))(sourceSurvey))
      const targetParentEntity = targetEntityByName[sourceParentName]
      const uniqueName = UniqueNameGenerator.generateUniqueName({
        startingName: NodeDef.getName(nd),
        existingNames: usedNames,
      })
      usedNames.add(uniqueName)
      const cloned = NodeDef.cloneIntoEntityDef({
        nodeDefParent: targetParentEntity,
        clonedNodeDefName: uniqueName,
        ignoreDefaultValues: false,
        ignoreApplicability: false,
        ignoreValidations: false,
      })(nd)
      return A.assocPath([NodeDef.keys.propsAdvanced, NodeDef.keysPropsAdvanced.chainUuid], newChainUuid)(cloned)
    })

    // Resolve categories/taxonomies referenced by cloned code/taxon analysis attributes:
    // reuse an existing one in the target survey (by uuid or name), or clone it from the source survey.
    const { clonedNodeDefs: resolvedClonedNodeDefs } =
      await NodeDefService.resolveAndCloneNodeDefsCategoriesAndTaxonomies(
        {
          user,
          sourceSurveyId,
          sourceSurvey,
          targetSurveyId: surveyId,
          targetSurvey,
          clonedNodeDefs: _remapAreaBasedEstimatedOf({ sourceNodeDefs: clonableAnalysisNodeDefs, clonedNodeDefs }),
        },
        tx
      )

    if (resolvedClonedNodeDefs.length > 0) {
      await NodeDefManager.insertNodeDefsBatch({ surveyId, nodeDefs: resolvedClonedNodeDefs }, tx)
    }

    const updatedTargetSurvey = await fetchSurveyFull(surveyId)
    const targetSurveyInfo = Survey.getSurveyInfo(updatedTargetSurvey)
    const defaultLang = Survey.getDefaultLanguage(targetSurveyInfo)
    const validation = await ChainValidator.validateChain({
      chain: insertedChain,
      chains: [...targetChains, insertedChain],
      defaultLang,
      survey: updatedTargetSurvey,
    })

    await DbUtils.runQueries(tx, [
      () => updateChainValidation({ surveyId, chainUuid: newChainUuid, validation }, tx),
      () => ActivityLogRepository.insert(user, surveyId, ActivityLog.type.chainCreate, insertedChain, false, tx),
      () => markSurveyDraft(surveyId, tx),
    ])

    return Chain.assocValidation(validation)(insertedChain)
  })
}
