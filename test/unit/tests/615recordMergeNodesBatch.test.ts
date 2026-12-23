import type { ArenaRecord, ArenaRecordNode, ArenaSurvey, ArenaUuid } from '@openforis/arena-core'
import { Records } from '@openforis/arena-core'

import * as Node from '@core/record/node'
import * as Record from '@core/record/record'
import { getContextUser } from '../../integration/config/context'
import * as DataTest from '../../utils/dataTest'
import * as RB from '../../utils/recordBuilder'

type NodesMap = { [nodeUuid: ArenaUuid]: ArenaRecordNode }

let survey: ArenaSurvey = null
let record: ArenaRecord = null

const getRoot = (): ArenaRecordNode => Record.getRootNode(record)
const getPlots = (): ArenaRecordNode[] =>
  Records.getChildren(getRoot())(record).filter((node) => Records.getChildren(node)(record).length > 0)

const newChildOf = (parent: ArenaRecordNode, uuid: ArenaUuid): ArenaRecordNode => {
  const sibling = Records.getChildren(parent)(record)[0]
  return { ...sibling, uuid, parentUuid: Node.getUuid(parent), dateModified: new Date().toISOString() }
}

const toMap = (...nodes: ArenaRecordNode[]): NodesMap => Object.fromEntries(nodes.map((node) => [node.uuid, node]))

describe('Record.mergeNodes', () => {
  beforeAll(async () => {
    const user = getContextUser()
    survey = await DataTest.createTestSurvey({ user })
    record = RB.record(
      user,
      survey,
      RB.entity(
        'cluster',
        RB.attribute('cluster_id', 1),
        RB.entity('plot', RB.attribute('plot_id', 1), RB.entity('tree', RB.attribute('tree_id', 1))),
        RB.entity('plot', RB.attribute('plot_id', 2))
      )
    ).build()
  })

  afterEach(() => {
    jest.restoreAllMocks()
  })

  it('adds the nodes all together, without copying the nodes of the record for each one', () => {
    const addNodes = jest.spyOn(Records, 'addNodes')
    const addNode = jest.spyOn(Records, 'addNode')
    const nodesCount = Object.keys(Record.getNodes(record)).length
    const nodesToMerge = toMap(...['a', 'b', 'c'].map((uuid) => newChildOf(getRoot(), uuid)))

    const recordUpdated = Record.mergeNodes(nodesToMerge)(record)

    expect(addNodes).toHaveBeenCalledTimes(1)
    expect(addNode).not.toHaveBeenCalled()
    expect(Object.keys(Record.getNodes(recordUpdated))).toHaveLength(nodesCount + 3)
    expect(Object.keys(Record.getNodes(record))).toHaveLength(nodesCount)
  })

  it('deletes an entity together with a descendant merged before it', () => {
    const [plot] = getPlots()
    const child = newChildOf(plot, 'child')
    const other = newChildOf(getRoot(), 'other')

    const recordUpdated = Record.mergeNodes(toMap(child, Node.assocDeleted(true)(plot), other))(record)

    expect(Record.getNodeByUuid('child')(recordUpdated)).toBeUndefined()
    expect(Record.getNodeByUuid(Node.getUuid(plot))(recordUpdated)).toBeUndefined()
    expect(Record.getNodeByUuid('other')(recordUpdated)).toBeDefined()
  })
})
