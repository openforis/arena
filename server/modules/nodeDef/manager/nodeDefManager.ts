import {
  ArenaAnyNodeDef,
  type ArenaNodeDefEntity,
  type ArenaNodeDefMap,
  type ArenaNodeDefPropsAdvanced,
  type ArenaNodeDefPropsWithLayout,
  type ArenaSurvey,
  type ArenaUser,
  ArenaUuid,
  NodeDefsFixer,
  type NodeDefType,
  Objects,
} from '@openforis/arena-core'

import * as ActivityLog from '@common/activityLog/activityLog'
import * as A from '@core/arena'
import * as ObjectUtils from '@core/objectUtils'
import * as NodeDef from '@core/survey/nodeDef'
import { getLockedRefPropsChanged } from '@core/survey/nodeDefEditGuards'
import * as NodeDefLayout from '@core/survey/nodeDefLayout'
import * as NodeDefLayoutUpdater from '@core/survey/nodeDefLayoutUpdater'
import * as Survey from '@core/survey/survey'
import SystemError, { StatusCodes } from '@core/systemError'
import { db, DbClient } from '@server/db/db'
import * as DbUtils from '@server/db/dbUtils'
import * as Log from '@server/log/log'
import * as ActivityLogRepository from '@server/modules/activityLog/repository/activityLogRepository'
import { markSurveyDraft } from '../../survey/repository/surveyRepository'
import * as NodeDefRepository from '../repository/nodeDefRepository'

import { NodeDefAreaBasedEstimateManager } from './nodeDefAreaBasedEstimateManager'

const logger = Log.getLogger('NodeDefManager')

export {
  addNodeDefsCycles,
  deleteNodeDefsCycles,
  deleteOrphaneNodeDefs,
  permanentlyDeleteNodeDefs,
  markNodeDefsWithoutCyclesDeleted,
  updateNodeDefAnalysisCycles,
  insertNodeDefsBatch,
  updateNodeDefPropsInBatch,
  unpublishNodeDefsProps,
} from '../repository/nodeDefRepository'

const _persistNodeDefLayout = (
  { surveyId, nodeDef }: { surveyId: number; nodeDef: ArenaAnyNodeDef },
  client: DbClient = db
) => {
  const { uuid: nodeDefUuid, parentUuid, props } = nodeDef
  const { layout } = props as ArenaNodeDefPropsWithLayout<unknown>
  return NodeDefRepository.updateNodeDefProps({ surveyId, nodeDefUuid, parentUuid, props: { layout } }, client)
}

const _onAncestorCyclesUpdate = async (
  {
    survey,
    nodeDefAncestor,
    cycles,
    cyclesPrev,
  }: { survey: ArenaSurvey; nodeDefAncestor: ArenaAnyNodeDef; cycles: string[]; cyclesPrev: string[] },
  client: DbClient = db
) => {
  const nodeDefsUpdated = {}

  const surveyId = Survey.getId(survey)
  const surveyInfo = Survey.getSurveyInfo(survey)
  const surveyCycleKeys = Survey.getCycleKeys(surveyInfo)

  const cyclesAdded = A.difference(cycles, cyclesPrev)
  const cyclesDeleted = A.difference(cyclesPrev, cycles)

  const batchUpdates = []
  Survey.getNodeDefsArray(survey)
    .filter(NodeDef.isDescendantOf(nodeDefAncestor))
    .forEach((nodeDefDescendant) => {
      // update descendant node def
      const cyclesOld = NodeDef.getCycles(nodeDefDescendant)

      // add new cycles to descendant def
      // remove removed cycles even in descendant def
      const cyclesUpdated = surveyCycleKeys.filter(
        (cycle) => !cyclesDeleted.includes(cycle) && (cyclesOld.includes(cycle) || cyclesAdded.includes(cycle))
      )
      const nodeDefDescendantUpdated = NodeDef.assocCycles(cyclesUpdated)(nodeDefDescendant)

      const { uuid: descendantUuid, parentUuid } = nodeDefDescendantUpdated

      // add db update to batch
      batchUpdates.push(() =>
        NodeDefRepository.updateNodeDefProps(
          { surveyId, nodeDefUuid: descendantUuid, parentUuid, props: { [NodeDef.propKeys.cycles]: cyclesUpdated } },
          client
        )
      )
      nodeDefsUpdated[descendantUuid] = nodeDefDescendantUpdated
    })

  // perform updates in batch
  await DbUtils.runQueries(client, batchUpdates)

  return nodeDefsUpdated
}

// ======= CREATE

export const insertNodeDef = (
  {
    user,
    survey,
    cycle = Survey.cycleOneKey,
    nodeDef: nodeDefParam,
    system = false,
    addLogs = true,
  }: {
    user: ArenaUser
    survey: ArenaSurvey
    cycle?: string
    nodeDef: ArenaAnyNodeDef
    system?: boolean
    addLogs?: boolean
  },
  client: DbClient = db
) =>
  client.tx(async (t) => {
    const surveyId = Survey.getId(survey)

    const nodeDef = await NodeDefRepository.insertNodeDef(surveyId, nodeDefParam, t)

    // the parent lists the new node def in each of its cycles (the designer creates it in one: `cycle`)
    // and only in the cycles the parent exists in (analysis node defs are created with every survey cycle)
    const cyclesNodeDef = NodeDef.getCycles(nodeDef).length > 0 ? NodeDef.getCycles(nodeDef) : [cycle]
    const nodeDefParent = Survey.getNodeDefByUuid(NodeDef.getParentUuid(nodeDef))(survey)
    const cyclesAdded = nodeDefParent
      ? cyclesNodeDef.filter((cycleKey) => NodeDef.getCycles(nodeDefParent).includes(cycleKey))
      : cyclesNodeDef
    const nodeDefParentUpdated = NodeDefLayoutUpdater.updateParentLayout({ survey, nodeDef, cyclesAdded })
    if (nodeDefParentUpdated) {
      await _persistNodeDefLayout({ surveyId, nodeDef: nodeDefParentUpdated }, t)
    }

    const areaEstimatedNodeDef = NodeDef.hasAreaBasedEstimated(nodeDef)
      ? await NodeDefAreaBasedEstimateManager.insertNodeDefAreaBasedEstimate(
          { survey, chainUuid: NodeDef.getChainUuid(nodeDef), estimatedOfNodeDef: nodeDef },
          t
        )
      : null

    if (addLogs) {
      await ActivityLogRepository.insert(user, surveyId, ActivityLog.type.nodeDefCreate, nodeDefParam, system, t)
    }

    await markSurveyDraft(surveyId, t)

    return {
      [NodeDef.getUuid(nodeDef)]: nodeDef,
      ...(nodeDefParentUpdated ? { [NodeDef.getUuid(nodeDefParentUpdated)]: nodeDefParentUpdated } : {}),
      ...(areaEstimatedNodeDef ? { [NodeDef.getUuid(areaEstimatedNodeDef)]: areaEstimatedNodeDef } : {}),
    }
  })

// ======= READ

export { fetchNodeDefByUuid, fetchSurveyHasUserDependentExpressions } from '../repository/nodeDefRepository'

export const fetchNodeDefsBySurveyId = async (
  {
    surveyId,
    surveyCycles,
    cycle = null,
    draft = false,
    advanced = false,
    includeDeleted = false,
    backup = false,
    includeAnalysis = true,
  }: {
    surveyId: number
    surveyCycles: string[]
    cycle?: string
    draft?: boolean
    advanced?: boolean
    includeDeleted?: boolean
    backup?: boolean
    includeAnalysis?: boolean
  },
  client: DbClient = db
) => {
  const nodeDefsDb = await NodeDefRepository.fetchNodeDefsBySurveyId(
    { surveyId, cycle, draft, advanced, includeDeleted, backup, includeAnalysis },
    client
  )
  const nodeDefs = ObjectUtils.toUuidIndexedObj(nodeDefsDb)

  const { nodeDefs: nodeDefsFixed, updatedNodeDefs } = NodeDefsFixer.fixNodeDefs({
    nodeDefs,
    cycles: surveyCycles,
    sideEffect: true,
  })
  const updatedNodeDefsCount = Object.values(updatedNodeDefs).length
  if (updatedNodeDefsCount) {
    logger.debug(`Survey ${surveyId} has broken node defs (${updatedNodeDefsCount} has been fixed)`)
  }

  return nodeDefsFixed
}

// ======= UPDATE

const coordinateHeightProps = new Set<string>([
  NodeDef.propKeys.includeAccuracy,
  NodeDef.propKeys.includeAltitude,
  NodeDef.propKeys.includeAltitudeAccuracy,
])

// props the minimum height in the form depends on (see NodeDefLayoutSizes)
const _isFormHeightProp = ({ nodeDef, prop }: { nodeDef: ArenaAnyNodeDef; prop: string }): boolean => {
  if (NodeDef.isCoordinate(nodeDef)) return coordinateHeightProps.has(prop)
  return NodeDef.isFile(nodeDef) && prop === NodeDef.propKeys.imagePreviewShown
}

const _propsUpdateRequiresParentLayoutUpdate = ({
  nodeDef,
  props,
}: {
  nodeDef: ArenaAnyNodeDef
  props: Record<string, any>
}) => Object.keys(props).some((prop) => _isFormHeightProp({ nodeDef, prop }))

const _isNameOrLabelOrActiveChanged = ({
  nodeDefPrev,
  nodeDef,
  props,
  propsAdvanced,
}: {
  nodeDefPrev: ArenaAnyNodeDef
  nodeDef: ArenaAnyNodeDef
  props: Record<string, any>
  propsAdvanced: ArenaNodeDefPropsAdvanced
}) =>
  (NodeDef.propKeys.name in props && NodeDef.getName(nodeDefPrev) !== NodeDef.getName(nodeDef)) ||
  (NodeDef.propKeys.labels in props && !Objects.isEqual(NodeDef.getLabels(nodeDefPrev), NodeDef.getLabels(nodeDef))) ||
  (NodeDef.keysPropsAdvanced.active in propsAdvanced && NodeDef.isActive(nodeDefPrev) !== NodeDef.isActive(nodeDef))

// Returns the area based estimate node def inserted, deleted or updated (if any).
const _updateAreaBasedEstimateOnPropsUpdate = (
  {
    survey,
    nodeDefPrev,
    nodeDef,
    props,
    propsAdvanced,
  }: {
    survey: ArenaSurvey
    nodeDefPrev: ArenaAnyNodeDef
    nodeDef: ArenaAnyNodeDef
    props: Record<string, any>
    propsAdvanced: ArenaNodeDefPropsAdvanced
  },
  t: DbClient
) => {
  const hasAreaBasedEstimateChanged =
    NodeDef.keysPropsAdvanced.hasAreaBasedEstimated in propsAdvanced &&
    NodeDef.hasAreaBasedEstimated(nodeDefPrev) !== NodeDef.hasAreaBasedEstimated(nodeDef)

  if (hasAreaBasedEstimateChanged) {
    return NodeDefAreaBasedEstimateManager.insertOrDeleteNodeDefAreaBasedEstimate({ survey, nodeDef }, t)
  }
  // node def name, label or active state changed => update node def area based estimate accordingly
  if (_isNameOrLabelOrActiveChanged({ nodeDefPrev, nodeDef, props, propsAdvanced })) {
    return NodeDefAreaBasedEstimateManager.updateNodeDefAreaBasedEstimate({ survey, nodeDef }, t)
  }
  return Promise.resolve(null)
}

// the category or taxonomy of a published attribute cannot change (the designer disables the selectors)
const _assertRefPropsCanChange = ({
  survey,
  nodeDefUuid,
  props,
}: {
  survey: ArenaSurvey
  nodeDefUuid: ArenaUuid
  props: Record<string, any>
}): void => {
  const nodeDef = Survey.getNodeDefByUuid(nodeDefUuid)(survey)
  // a node def missing from the (cycle filtered) survey can't be checked: its lock would be skipped
  if (!nodeDef && [NodeDef.propKeys.categoryUuid, NodeDef.propKeys.taxonomyUuid].some((key) => key in props)) {
    throw new SystemError('appErrors:survey.nodeDefNameNotFound', { name: nodeDefUuid }, StatusCodes.NOT_FOUND)
  }
  const [propKey] = getLockedRefPropsChanged({ survey, nodeDef, props })
  if (propKey) {
    throw new SystemError(
      'appErrors:survey.nodeDefRefLocked',
      { name: NodeDef.getName(nodeDef), prop: propKey },
      StatusCodes.CONFLICT
    )
  }
}

/**
 * Refuses a batch of props updates that changes the category or taxonomy of a published attribute (same rule as
 * updateNodeDefProps, for the batch route).
 * @param {object} params - Parameters.
 * @param {object} params.survey - Survey (draft).
 * @param {object[]} params.nodeDefs - Updates: { nodeDefUuid, props }.
 * @throws {SystemError} 409 `appErrors:survey.nodeDefRefLocked` on the first locked change.
 */
export const assertNodeDefsRefPropsCanChange = ({
  survey,
  nodeDefs,
}: {
  survey: ArenaSurvey
  nodeDefs: { nodeDefUuid: ArenaUuid; props?: Record<string, any> }[]
}): void => {
  for (const { nodeDefUuid, props = {} } of nodeDefs) {
    _assertRefPropsCanChange({ survey, nodeDefUuid, props })
  }
}

export const updateNodeDefProps = (
  {
    user,
    survey,
    nodeDefUuid,
    parentUuid,
    props = {},
    propsAdvanced = {},
    system = false,
    markSurveyAsDraft = true,
  }: {
    user: ArenaUser
    survey: ArenaSurvey
    nodeDefUuid: ArenaUuid
    parentUuid: ArenaUuid
    props?: Record<string, any>
    propsAdvanced?: ArenaNodeDefPropsAdvanced
    system?: boolean
    markSurveyAsDraft?: boolean
  },
  client: DbClient = db
) =>
  client.tx(async (t) => {
    const surveyId = Survey.getId(survey)

    const nodeDefPrev = Survey.getNodeDefByUuid(nodeDefUuid)(survey)

    _assertRefPropsCanChange({ survey, nodeDefUuid, props })

    const nodeDefsUpdated: ArenaNodeDefMap = {}
    let surveyUpdated = survey

    const _addNodeDefsUpdatedToSurvey = (nodeDefs) => {
      Object.assign(nodeDefsUpdated, nodeDefs)
      surveyUpdated = Survey.mergeNodeDefs(nodeDefs)(surveyUpdated)
    }

    const _addNodeDefUpdatedToSurvey = (nodeDef) => {
      if (nodeDef) {
        _addNodeDefsUpdatedToSurvey({ [NodeDef.getUuid(nodeDef)]: nodeDef })
      }
    }

    // update node def into db
    const nodeDef = await NodeDefRepository.updateNodeDefProps(
      { surveyId, nodeDefUuid, parentUuid, props, propsAdvanced },
      t
    )
    _addNodeDefUpdatedToSurvey(nodeDef)

    const updatingCycles = NodeDef.propKeys.cycles in props

    if (updatingCycles) {
      const cycles = props[NodeDef.propKeys.cycles]
      const cyclesPrev = NodeDef.getCycles(nodeDefPrev)

      if (NodeDef.isEntity(nodeDef)) {
        // Update nodeDef descendants cycles
        const nodeDefsCyclesUpdated = await _onAncestorCyclesUpdate(
          { survey: surveyUpdated, nodeDefAncestor: nodeDef, cycles, cyclesPrev },
          t
        )
        _addNodeDefsUpdatedToSurvey(nodeDefsCyclesUpdated)
      }

      // update layout
      _addNodeDefsUpdatedToSurvey(
        NodeDefLayoutUpdater.updateLayoutOnCyclesUpdate({ survey: surveyUpdated, nodeDefUuid, cycles, cyclesPrev })
      )
    }

    if (_propsUpdateRequiresParentLayoutUpdate({ nodeDef, props })) {
      const nodeDefParent = Survey.getNodeDefParent(nodeDef)(surveyUpdated)
      const nodeDefParentUpdated = NodeDefLayoutUpdater.adjustLayoutChildrenHeights({
        survey: surveyUpdated,
        nodeDef: nodeDefParent,
      })
      _addNodeDefUpdatedToSurvey(nodeDefParentUpdated)
    }

    const updatingLayout = NodeDefLayout.keys.layout in props

    if (updatingLayout) {
      const layout = props[NodeDefLayout.keys.layout]
      const nodeDefsLayoutUpdated = NodeDefLayoutUpdater.updateLayout({
        survey: surveyUpdated,
        nodeDefUuid,
        layout,
        nodeDefPrev,
      })
      _addNodeDefsUpdatedToSurvey(nodeDefsLayoutUpdated)
    }

    if (NodeDef.isAnalysis(nodeDef)) {
      _addNodeDefUpdatedToSurvey(
        await _updateAreaBasedEstimateOnPropsUpdate({ survey, nodeDefPrev, nodeDef, props, propsAdvanced }, t)
      )
    }
    const logContent = {
      uuid: nodeDefUuid,
      ...(A.isEmpty(props) ? {} : { props }),
      ...(A.isEmpty(propsAdvanced) ? {} : { propsAdvanced }),
    }

    // persist changes in db
    await DbUtils.runQueries(t, [
      ...Object.values(nodeDefsUpdated).map(
        (nodeDefToUpdate) => () => _persistNodeDefLayout({ surveyId, nodeDef: nodeDefToUpdate }, t)
      ),
      ...(markSurveyAsDraft ? [() => markSurveyDraft(surveyId, t)] : []),
      () => ActivityLogRepository.insert(user, surveyId, ActivityLog.type.nodeDefUpdate, logContent, system, t),
    ])

    return nodeDefsUpdated
  })

const rebuildDescendantNodeDefHierarchy = ({
  nodeDefOriginal,
  nodeDefUpdated,
  nodeDefDescendant,
}: {
  nodeDefOriginal: ArenaAnyNodeDef
  nodeDefUpdated: ArenaAnyNodeDef
  nodeDefDescendant: ArenaAnyNodeDef
}) => {
  const nodeDefUuid = NodeDef.getUuid(nodeDefUpdated)
  const newMetaHierarchyFirstPart = [...NodeDef.getMetaHierarchy(nodeDefUpdated), nodeDefUuid]

  // Find the position where the old hierarchy ends and append the remaining path
  const oldHierarchyLength = NodeDef.getMetaHierarchy(nodeDefOriginal).length + 1 // +1 for the source node itself
  const descendantOldHierarchy = NodeDef.getMetaHierarchy(nodeDefDescendant)
  const remainingPath = descendantOldHierarchy.slice(oldHierarchyLength)

  const updatedMetaHierarchy = [...newMetaHierarchyFirstPart, ...remainingPath]

  return NodeDef.assocMetaHierarchy(updatedMetaHierarchy)(nodeDefDescendant)
}

const checkCanMoveNodeDef = ({
  nodeDef,
  targetParentNodeDef,
}: {
  nodeDef: ArenaAnyNodeDef
  targetParentNodeDef: ArenaNodeDefEntity
}) => {
  if (NodeDef.isEntity(nodeDef)) {
    // Validation: prevent moving an entity into itself or into one of its descendants
    if (NodeDef.isEqual(nodeDef)(targetParentNodeDef)) {
      throw new Error('Cannot move an entity into itself')
    }
    if (NodeDef.isDescendantOf(nodeDef)(targetParentNodeDef)) {
      throw new Error('Cannot move an entity into one of its descendants')
    }
  }
}

const updateDescendantsLayout = async ({
  survey,
  nodeDefSource,
  nodeDefUpdated,
  t,
}: {
  survey: ArenaSurvey
  nodeDefSource: ArenaAnyNodeDef
  nodeDefUpdated: ArenaAnyNodeDef
  t: DbClient
}) => {
  const nodeDefsUpdatedByUuid = {}
  const surveyId = Survey.getId(survey)
  const descendants = Survey.getNodeDefDescendants({ nodeDef: nodeDefSource })(survey)

  const batchUpdates = []
  for (const nodeDefDescendant of descendants) {
    const descendantUpdated = rebuildDescendantNodeDefHierarchy({
      nodeDefOriginal: nodeDefSource,
      nodeDefUpdated,
      nodeDefDescendant,
    })

    const descendantUuid = NodeDef.getUuid(nodeDefDescendant)

    batchUpdates.push(() =>
      NodeDefRepository.updateNodeDefProps(
        {
          surveyId,
          nodeDefUuid: descendantUuid,
          parentUuid: NodeDef.getParentUuid(nodeDefDescendant),
          meta: NodeDef.getMeta(descendantUpdated),
        },
        t
      )
    )
    nodeDefsUpdatedByUuid[descendantUuid] = descendantUpdated
  }

  // Perform all descendant updates in batch
  if (batchUpdates.length > 0) {
    await DbUtils.runQueries(t, batchUpdates)
  }
  return nodeDefsUpdatedByUuid
}

const getLayoutInParentEntityByCycles = ({ survey, nodeDef }: { survey: ArenaSurvey; nodeDef: ArenaAnyNodeDef }) => {
  const nodeDefUuid = NodeDef.getUuid(nodeDef)
  const nodeDefSourceLayoutPrevByCycle = {}
  const nodeDefSourceParent = Survey.getNodeDefParent(nodeDef)(survey)
  const cycles = NodeDef.getCycles(nodeDef)
  for (const cycle of cycles) {
    if (NodeDefLayout.isRenderTable(cycle)(nodeDef)) {
      nodeDefSourceLayoutPrevByCycle[cycle] = NodeDefLayout.getLayoutChild({ cycle, childDefUuid: nodeDefUuid })(
        nodeDefSourceParent
      )
    }
  }
  return nodeDefSourceLayoutPrevByCycle
}

export const addOrRemoveNodeDefInParentLayout = async (
  {
    survey,
    nodeDef,
    add = true,
    layoutInParentByCycle = null,
  }: {
    survey: ArenaSurvey
    nodeDef: ArenaAnyNodeDef
    add?: boolean
    layoutInParentByCycle?: Record<string, any>
  },
  client: DbClient = db
) => {
  const nodeDefParent = Survey.getNodeDefParent(nodeDef)(survey)
  if (nodeDefParent) {
    const cycles = NodeDef.getCycles(nodeDef)
    const parentUpdated = NodeDefLayoutUpdater.updateParentLayout({
      survey,
      nodeDef,
      cyclesAdded: add ? cycles : [],
      cyclesDeleted: add ? [] : cycles,
      layoutInParentByCycle,
    })
    if (parentUpdated) {
      const surveyId = Survey.getId(survey)
      await _persistNodeDefLayout({ surveyId, nodeDef: parentUpdated }, client)
    }
    return parentUpdated
  }
}

export const moveNodeDef = (
  {
    user,
    survey,
    nodeDefUuid,
    targetParentNodeDefUuid,
  }: { user: ArenaUser; survey: ArenaSurvey; nodeDefUuid: ArenaUuid; targetParentNodeDefUuid: ArenaUuid },
  client: DbClient = db
) =>
  client.tx(async (t) => {
    const result = {}

    const addOrRemoveInParentLayout = async ({ nodeDef, add = true, layoutInParentByCycle = null }) => {
      const parentUpdated = await addOrRemoveNodeDefInParentLayout({ survey, nodeDef, add, layoutInParentByCycle }, t)
      if (parentUpdated) {
        result[NodeDef.getUuid(parentUpdated)] = parentUpdated
      }
    }

    const surveyId = Survey.getId(survey)

    const nodeDefSource = Survey.getNodeDefByUuid(nodeDefUuid)(survey)
    const targetParentNodeDef = Survey.getNodeDefByUuid(targetParentNodeDefUuid)(survey)
    if (!NodeDef.isEntity(targetParentNodeDef)) {
      throw new Error('The target parent node definition must be an entity')
    }

    checkCanMoveNodeDef({ nodeDef: nodeDefSource, targetParentNodeDef })

    const layoutInParentByCycle = getLayoutInParentEntityByCycles({ survey, nodeDef: nodeDefSource })

    await addOrRemoveInParentLayout({ nodeDef: nodeDefSource, add: false })

    let nodeDefUpdated = NodeDef.changeParentEntity({ targetParentNodeDef })(nodeDefSource)

    nodeDefUpdated = await NodeDefRepository.updateNodeDefProps(
      { surveyId, nodeDefUuid, parentUuid: targetParentNodeDefUuid, meta: NodeDef.getMeta(nodeDefUpdated) },
      t
    )

    result[nodeDefUuid] = nodeDefUpdated

    // If moving an entity, update all descendants' meta hierarchy
    if (NodeDef.isEntity(nodeDefSource)) {
      await updateDescendantsLayout({ survey, nodeDefSource, nodeDefUpdated, t })
    }

    // add node def to target parent layout
    await addOrRemoveInParentLayout({ nodeDef: nodeDefUpdated, add: true, layoutInParentByCycle })

    await ActivityLogRepository.insert(user, surveyId, ActivityLog.type.nodeDefUpdate, nodeDefUpdated, false, t)

    await markSurveyDraft(surveyId, t)

    return result
  })

export const convertNodeDef = (
  {
    user,
    survey,
    nodeDefUuid,
    toType,
  }: { user: ArenaUser; survey: ArenaSurvey; nodeDefUuid: ArenaUuid; toType: NodeDefType },
  client: DbClient = db
) =>
  client.tx(async (t) => {
    const surveyId = Survey.getId(survey)

    const nodeDef = Survey.getNodeDefByUuid(nodeDefUuid)(survey)

    if (!NodeDef.getConvertibleTypes(nodeDef).includes(toType)) {
      throw new SystemError('nodeDefConversionNotAllowed', { name: NodeDef.getName(nodeDef), toType })
    }

    let nodeDefUpdated
    if (NodeDef.isPublished(nodeDef)) {
      // props are kept; validations in the draft make the survey publish re-validate the records
      await NodeDefRepository.updateNodeDefType({ surveyId, nodeDefUuid, type: toType }, t)
      nodeDefUpdated = await NodeDefRepository.updateNodeDefProps(
        {
          surveyId,
          nodeDefUuid,
          parentUuid: NodeDef.getParentUuid(nodeDef),
          propsAdvanced: { [NodeDef.keysPropsAdvanced.validations]: NodeDef.getValidations(nodeDef) },
        },
        t
      )
    } else {
      const nodeDefConverted = NodeDef.convertToType({ toType })(nodeDef)
      nodeDefUpdated = await NodeDefRepository.updateNodeDefTypeAndProps(
        {
          surveyId,
          nodeDefUuid,
          type: toType,
          props: NodeDef.getProps(nodeDefConverted),
          propsAdvanced: NodeDef.getPropsAdvanced(nodeDefConverted),
        },
        t
      )
    }
    await ActivityLogRepository.insert(user, surveyId, ActivityLog.type.nodeDefConversion, nodeDefUpdated, false, t)

    await markSurveyDraft(surveyId, t)

    return nodeDefUpdated
  })

export const publishNodeDefsProps = async (surveyId: number, langsDeleted: string[], client: DbClient = db) => {
  await NodeDefRepository.publishNodeDefsProps(surveyId, client)

  if (!A.isEmpty(langsDeleted)) {
    // delete labels
    await DbUtils.runQueries(
      client,
      langsDeleted.map((lang) => () => NodeDefRepository.deleteNodeDefsLabels(surveyId, lang, client))
    )
    // delete descriptions
    await DbUtils.runQueries(
      client,
      langsDeleted.map((lang) => () => NodeDefRepository.deleteNodeDefsDescriptions(surveyId, lang, client))
    )
    // delete validation messages
    await NodeDefRepository.deleteNodeDefsValidationMessageLabels(surveyId, langsDeleted, client)
  }
}

// ======= DELETE

export const markNodeDefDeleted = (
  {
    user,
    survey,
    nodeDefUuid,
    cycle = null,
  }: { user: ArenaUser; survey: ArenaSurvey; nodeDefUuid: ArenaUuid; cycle?: string },
  client: DbClient = db
) =>
  client.tx(async (t) => {
    const surveyId = Survey.getId(survey)
    const nodeDef = await NodeDefRepository.markNodeDefDeleted(surveyId, nodeDefUuid, t)

    const cyclesDeleted = cycle ? [cycle] : Survey.getCycleKeys(survey)
    const nodeDefParentUpdated = NodeDefLayoutUpdater.updateParentLayout({ survey, nodeDef, cyclesDeleted })
    if (nodeDefParentUpdated) {
      await _persistNodeDefLayout({ surveyId, nodeDef: nodeDefParentUpdated }, t)
    }

    await markSurveyDraft(surveyId, t)

    const logContent = { uuid: nodeDefUuid, name: NodeDef.getName(nodeDef) }
    await ActivityLogRepository.insert(user, surveyId, ActivityLog.type.nodeDefMarkDeleted, logContent, false, t)

    return {
      [nodeDefUuid]: nodeDef,
      ...(nodeDefParentUpdated ? { [nodeDefParentUpdated.uuid]: nodeDefParentUpdated } : {}),
    }
  })
