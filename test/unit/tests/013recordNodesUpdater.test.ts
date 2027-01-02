import type { ArenaRecord, ArenaSurvey } from '@openforis/arena-core'

import * as Node from '@core/record/node'
import * as Record from '@core/record/record'
import * as Survey from '@core/survey/survey'
import { getContextUser } from '../../integration/config/context'
import * as DataTest from '../../utils/dataTest'
import * as RecordUtils from '../../utils/recordUtils'
import * as SurveyUtils from '../../utils/surveyUtils'

let survey: ArenaSurvey = null
let record: ArenaRecord = null

const getNodeDef = (path) => SurveyUtils.getNodeDefByPath({ survey, path })

describe('RecordNodesUpdater Test', () => {
  beforeAll(async () => {
    const user = getContextUser()

    survey = await DataTest.createTestSurvey({ user })

    record = DataTest.createTestRecord({ user, survey })
  }, 10000)

  it('Test update nodes with new values', async () => {
    const plotIdDef = getNodeDef('cluster/plot/plot_id')
    const treeDef = getNodeDef('cluster/plot/tree')
    const treeIdDef = getNodeDef('cluster/plot/tree/tree_id')
    const treeDbhDef = getNodeDef('cluster/plot/tree/dbh')

    const { record: recordUpdated, nodes: nodesUpdated } = await Record.updateAttributesWithValues({
      survey,
      entityDefUuid: treeDef.uuid,
      valuesByDefUuid: { [plotIdDef.uuid]: 1, [treeIdDef.uuid]: 2, [treeDbhDef.uuid]: 20 },
    })(record)

    // expect only one node modified, plus its ancestors (cluster, plot, tree) updated in their date modified
    expect(Object.values(nodesUpdated)).toHaveLength(1 + 3)

    // expect node value has been updated
    const dbhUpdatedNode = RecordUtils.findNodeByPath('cluster/plot[0]/tree[1]/dbh')(survey, recordUpdated)
    expect(Node.getValue(dbhUpdatedNode)).toBe(20)
  })

  it('Test update nodes with new values does not have side effect on record', async () => {
    const plotIdDef = getNodeDef('cluster/plot/plot_id')
    const treeDef = getNodeDef('cluster/plot/tree')
    const treeIdDef = getNodeDef('cluster/plot/tree/tree_id')
    const treeDbhDef = getNodeDef('cluster/plot/tree/dbh')

    await Record.updateAttributesWithValues({
      survey,
      entityDefUuid: treeDef.uuid,
      valuesByDefUuid: { [plotIdDef.uuid]: 1, [treeIdDef.uuid]: 2, [treeDbhDef.uuid]: 20 },
    })(record)

    // expect old record value hasn't been modified
    const dbhOldNode = RecordUtils.findNodeByPath('cluster/plot[0]/tree[1]/dbh')(survey, record)
    expect(Node.getValue(dbhOldNode)).toBe(10.123)
  })

  it('Test update nodes (insertMissingNodes=false) with missing parent entity throws error', async () => {
    const plotIdDef = getNodeDef('cluster/plot/plot_id')
    const treeDef = getNodeDef('cluster/plot/tree')
    const treeIdDef = getNodeDef('cluster/plot/tree/tree_id')
    const treeDbhDef = getNodeDef('cluster/plot/tree/dbh')

    await expect(
      Record.updateAttributesWithValues({
        survey,
        entityDefUuid: treeDef.uuid,
        valuesByDefUuid: { [plotIdDef.uuid]: 1, [treeIdDef.uuid]: 3, [treeDbhDef.uuid]: 10 },
      })(record)
    ).rejects.toThrow()
  })

  it('Test update nodes (insertMissingNodes=true) with missing parent entity', async () => {
    const plotIdDef = getNodeDef('cluster/plot/plot_id')
    const treeDef = getNodeDef('cluster/plot/tree')
    const treeIdDef = getNodeDef('cluster/plot/tree/tree_id')
    const treeDbhDef = getNodeDef('cluster/plot/tree/dbh')

    const { record: recordUpdated, nodes: nodesUpdated } = await Record.updateAttributesWithValues({
      survey,
      entityDefUuid: treeDef.uuid,
      valuesByDefUuid: { [plotIdDef.uuid]: 1, [treeIdDef.uuid]: 3, [treeDbhDef.uuid]: 10 },
      insertMissingNodes: true,
    })(record)

    // expect plot descendant nodes created
    const expectedNodesCreatedCount = 1 + Survey.getNodeDefChildren({ nodeDef: treeDef })(survey).length // tree node + descendants
    // ancestors (cluster, plot) updated in their date modified
    expect(Object.values(nodesUpdated)).toHaveLength(expectedNodesCreatedCount + 2)

    // expect node value has been updated
    const dbhInsertedNode = RecordUtils.findNodeByPath('cluster/plot[0]/tree[2]/dbh')(survey, recordUpdated)
    expect(Node.getValue(dbhInsertedNode)).toBe(10)

    // expect default value on tree_status has been updated
    const treeStatusInsertedNode = RecordUtils.findNodeByPath('cluster/plot[0]/tree[2]/tree_status')(
      survey,
      recordUpdated
    )
    const treeStatusLiveCategoryItemUuid = SurveyUtils.getCategoryItemUuid({
      survey,
      categoryName: 'tree_status',
      codesPath: ['L'],
    })
    expect(Node.getCategoryItemUuid(treeStatusInsertedNode)).toEqual(treeStatusLiveCategoryItemUuid)
  })

  it('Test update code attribute', async () => {
    const plotIdDef = getNodeDef('cluster/plot/plot_id')
    const treeDef = getNodeDef('cluster/plot/tree')
    const treeIdDef = getNodeDef('cluster/plot/tree/tree_id')
    const treeStatusDef = getNodeDef('cluster/plot/tree/tree_status')

    const treeStatusDeadCategoryItem = SurveyUtils.getCategoryItem({
      survey,
      categoryName: 'tree_status',
      codesPath: ['D'],
    })

    const { record: recordUpdated } = await Record.updateAttributesWithValues({
      survey,
      entityDefUuid: treeDef.uuid,
      valuesByDefUuid: {
        [plotIdDef.uuid]: 1,
        [treeIdDef.uuid]: 2,
        [treeStatusDef.uuid]: Node.newNodeValueCode({ itemUuid: treeStatusDeadCategoryItem.uuid }),
      },
      insertMissingNodes: true,
    })(record)

    const treeNode = RecordUtils.findNodeByPath('cluster/plot[0]/tree[1]')(survey, recordUpdated)
    const treeStatusNode = Record.getNodeChildByDefUuid(treeNode, treeStatusDef.uuid)(recordUpdated)

    expect(Node.getCategoryItemUuid(treeStatusNode)).toEqual(treeStatusDeadCategoryItem.uuid)
  })

  it('Test update node updates dependent nodes (applicability)', async () => {
    const plotIdDef = getNodeDef('cluster/plot/plot_id')
    const treeDef = getNodeDef('cluster/plot/tree')
    const treeIdDef = getNodeDef('cluster/plot/tree/tree_id')
    const treeStatusDef = getNodeDef('cluster/plot/tree/tree_status')
    const treeHeightDef = getNodeDef('cluster/plot/tree/tree_height')

    const treeStatusDeadCategoryItem = SurveyUtils.getCategoryItem({
      survey,
      categoryName: 'tree_status',
      codesPath: ['D'],
    })

    const { record: recordUpdated } = await Record.updateAttributesWithValues({
      survey,
      entityDefUuid: treeDef.uuid,
      valuesByDefUuid: {
        [plotIdDef.uuid]: 1,
        [treeIdDef.uuid]: 2,
        [treeStatusDef.uuid]: Node.newNodeValueCode({ itemUuid: treeStatusDeadCategoryItem.uuid }),
      },
      insertMissingNodes: true,
    })(record)

    // expect tree_height to be not applicable
    const treeNode = RecordUtils.findNodeByPath('cluster/plot[0]/tree[1]')(survey, recordUpdated)
    const treeHeightApplicable = Node.isChildApplicable(treeHeightDef.uuid)(treeNode)
    expect(treeHeightApplicable).toBe(false)
  })

  it('Test update node without updating dependents, then update them at once (applicability)', async () => {
    const plotIdDef = getNodeDef('cluster/plot/plot_id')
    const treeDef = getNodeDef('cluster/plot/tree')
    const treeIdDef = getNodeDef('cluster/plot/tree/tree_id')
    const treeStatusDef = getNodeDef('cluster/plot/tree/tree_status')
    const treeHeightDef = getNodeDef('cluster/plot/tree/tree_height')

    const treeStatusDeadCategoryItem = SurveyUtils.getCategoryItem({
      survey,
      categoryName: 'tree_status',
      codesPath: ['D'],
    })
    const valuesByDefUuid = {
      [plotIdDef.uuid]: 1,
      [treeIdDef.uuid]: 2,
      [treeStatusDef.uuid]: Node.newNodeValueCode({ itemUuid: treeStatusDeadCategoryItem.uuid }),
    }

    const { entity, updateResult: entityUpdateResult } = await Record.getOrCreateEntityByKeys({
      survey,
      entityDefUuid: treeDef.uuid,
      valuesByDefUuid,
      insertMissingNodes: true,
      updateDependents: false,
    })(record)

    const attributesUpdateResult = await Record.updateAttributesInEntityWithValues({
      survey,
      entity,
      valuesByDefUuid,
      updateDependents: false,
    })(entityUpdateResult.record)

    // dependents not updated yet: tree_height still applicable
    const treeNodeBefore = Record.getNodeByUuid(Node.getUuid(entity))(attributesUpdateResult.record)
    expect(Node.isChildApplicable(treeHeightDef.uuid)(treeNodeBefore)).toBe(true)

    const { record: recordUpdated } = await Record.afterNodesUpdate({
      survey,
      record: attributesUpdateResult.record,
      nodes: { ...entityUpdateResult.nodes, ...attributesUpdateResult.nodes },
    })

    // dependents updated: tree_height not applicable
    const treeNodeAfter = Record.getNodeByUuid(Node.getUuid(entity))(recordUpdated)
    expect(Node.isChildApplicable(treeHeightDef.uuid)(treeNodeAfter)).toBe(false)
  })

  it('Test get or create entity under a known parent without ancestor key values', async () => {
    const treeDef = getNodeDef('cluster/plot/tree')
    const treeIdDef = getNodeDef('cluster/plot/tree/tree_id')
    const plot = RecordUtils.findNodeByPath('cluster/plot[1]')(survey, record)
    const getOrCreateTree = (treeId: number, recordParam: ArenaRecord) =>
      Record.getOrCreateEntityByKeys({
        survey,
        entityDefUuid: treeDef.uuid,
        parentNode: plot,
        valuesByDefUuid: { [treeIdDef.uuid]: treeId },
        insertMissingNodes: true,
      })(recordParam)

    const { entity: treeCreated, updateResult } = await getOrCreateTree(99, record)
    expect(Node.getParentUuid(treeCreated)).toBe(Node.getUuid(plot))
    expect(Node.isCreated(treeCreated)).toBe(true)

    const { entity: treeFound } = await getOrCreateTree(99, updateResult.record)
    expect(Node.getUuid(treeFound)).toBe(Node.getUuid(treeCreated))
  })

  it('Test update node in nested single entities', async () => {
    const plotDef = getNodeDef('cluster/plot')
    const plotIdDef = getNodeDef('cluster/plot/plot_id')
    const plotRemarksDef = getNodeDef('cluster/plot/plot_details/plot_remarks')

    const { record: recordUpdated } = await Record.updateAttributesWithValues({
      survey,
      entityDefUuid: plotDef.uuid,
      valuesByDefUuid: { [plotIdDef.uuid]: 1, [plotRemarksDef.uuid]: 'This is plot 1 (modified)' },
    })(record)

    // expect plot remarks to be "This is plot 1 (modified)"
    const plotRemarksNode = RecordUtils.findNodeByPath('cluster/plot[0]/plot_details/plot_remarks')(
      survey,
      recordUpdated
    )
    expect(Node.getValue(plotRemarksNode)).toBe('This is plot 1 (modified)')
  })
})
