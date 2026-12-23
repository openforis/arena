import type { ArenaRecord, ArenaRecordNode, ArenaRecordNodesMap, ArenaSurvey, ArenaUuid } from '@openforis/arena-core'

import * as Node from '@core/record/node'
import * as Record from '@core/record/record'
import * as NodeDef from '@core/survey/nodeDef'
import * as NodeDefExpression from '@core/survey/nodeDefExpression'
import * as RB from '../../utils/recordBuilder'
import { findNodeByPath } from '../../utils/recordUtils'
import * as SB from '../../utils/surveyBuilder'
import * as SurveyUtils from '../../utils/surveyUtils'
import { countWork, type WorkCounter } from '../../utils/workCounter'

/**
 * Guards against performance regressions of the record creation and edit, when the record has many nodes.
 * They measure the work done on the nodes of the record (nodes read, scans or copies of all the nodes) and not the time
 * elapsed: the results are always the same, on every machine. When one of them fails, the operation got slower on big records.
 * They do not detect an operation doing the same work more slowly: use the benchmarks in test/perf for that.
 * The DB queries are checked by the integration test 081recordUpdatePerformanceTest.
 */

type RecordSize = { plots: number; trees: number }
type RecordUpdate = (params: { record: ArenaRecord; sideEffect: boolean }) => Promise<{ nodes: ArenaRecordNodesMap }>

const SMALL: RecordSize = { plots: 2, trees: 10 }
const MORE_TREES: RecordSize = { plots: 2, trees: 40 }
const MORE_PLOTS: RecordSize = { plots: 8, trees: 10 }

const { integer, decimal, text } = NodeDef.nodeDefType
const user = { uuid: 'performance-test-user-uuid', authGroups: [] } as any
const providers = { categoryItemProvider: null, taxonProvider: null, areaOfInterestProvider: null, timezoneOffset: 0 }

const expr = (expression: string) => NodeDefExpression.createExpression({ expression })

const createSurvey = (): Promise<ArenaSurvey> =>
  SB.survey(
    user,
    SB.entity(
      'cluster',
      SB.attribute('cluster_id', integer).key(),
      SB.entity(
        'plot',
        SB.attribute('plot_id', integer).key(),
        SB.attribute('dbh_sum', decimal).readOnly().defaultValues(expr('sum(tree.dbh)')),
        SB.entity(
          'tree',
          SB.attribute('tree_id', integer).key(),
          SB.attribute('dbh', decimal).expressions(expr('dbh > 0')),
          SB.attribute('dbh_double', decimal).readOnly().defaultValues(expr('dbh * 2')),
          SB.attribute('height', decimal).applyIf('dbh > 10'),
          SB.attribute('notes', text)
        ).multiple()
      ).multiple()
    )
  ).build()

const createSurveyWithAttributes = (attributesCount: number): Promise<ArenaSurvey> =>
  SB.survey(
    user,
    SB.entity(
      'cluster',
      SB.attribute('cluster_id', integer).key(),
      ...Array.from({ length: attributesCount }, (_, index) => SB.attribute(`attribute_${index}`, text))
    )
  ).build()

let survey: ArenaSurvey = null

const createRecord = ({ plots, trees }: RecordSize): ArenaRecord =>
  RB.record(
    user,
    survey,
    RB.entity(
      'cluster',
      RB.attribute('cluster_id', 1),
      ...Array.from({ length: plots }, (_p, plotIndex) =>
        RB.entity(
          'plot',
          RB.attribute('plot_id', plotIndex + 1),
          RB.attribute('dbh_sum', 20 * trees),
          ...Array.from({ length: trees }, (_t, treeIndex) =>
            RB.entity(
              'tree',
              RB.attribute('tree_id', treeIndex + 1),
              RB.attribute('dbh', 20),
              RB.attribute('dbh_double', 40),
              RB.attribute('height', 5),
              RB.attribute('notes', 'a')
            )
          )
        )
      )
    )
  ).build()

const defUuid = (path: string): ArenaUuid => SurveyUtils.getNodeDefByPath({ survey, path }).uuid

// data entry: the node is replaced, then its dependents are updated
const editAttribute =
  (attributeName: string, value: unknown): RecordUpdate =>
  ({ record, sideEffect }) => {
    const attribute = findNodeByPath(`cluster/plot[0]/tree[2]/${attributeName}`)(survey, record) as ArenaRecordNode
    const node = Node.assocUpdated(true)({ ...attribute, value })
    return Record.updateNodesDependents({
      user,
      survey,
      ...providers,
      record: Record.assocNode(node, { sideEffect: true })(record),
      nodes: { [node.uuid]: node },
      sideEffect,
    })
  }

// data import: the tree is found by its keys, or created
const importTree =
  ({ treeId, values }: { treeId: number; values: { [attributeName: string]: unknown } }): RecordUpdate =>
  ({ record, sideEffect }) => {
    const valuesByDefUuid = {
      [defUuid('cluster/cluster_id')]: 1,
      [defUuid('cluster/plot/plot_id')]: 1,
      [defUuid('cluster/plot/tree/tree_id')]: treeId,
    }
    for (const [attributeName, value] of Object.entries(values)) {
      valuesByDefUuid[defUuid(`cluster/plot/tree/${attributeName}`)] = value as number
    }
    return Record.updateAttributesWithValues({
      user,
      survey,
      ...providers,
      entityDefUuid: defUuid('cluster/plot/tree'),
      valuesByDefUuid,
      insertMissingNodes: true,
      sideEffect,
    })(record)
  }

const countUpdateWork = async ({
  size,
  update,
  sideEffect = true,
}: {
  size: RecordSize
  update: RecordUpdate
  sideEffect?: boolean
}): Promise<WorkCounter> => {
  const record = createRecord(size)
  const { proxy, counter } = countWork(Record.getNodes(record))
  const { nodes } = await update({ record: { ...record, nodes: proxy }, sideEffect })
  // the update did something
  expect(Object.keys(nodes).length).toBeGreaterThan(0)
  return counter
}

// maxReadsPerSibling: nodes read for every other tree of the same plot (keys comparison, sum of the plot);
// about 1.5 times the current ones
const updates: { name: string; update: RecordUpdate; maxReadsPerSibling: number }[] = [
  { name: 'edit an attribute without dependents', update: editAttribute('notes', 'b'), maxReadsPerSibling: 2 },
  { name: 'edit an attribute with dependents', update: editAttribute('dbh', 30), maxReadsPerSibling: 8 },
  { name: 'edit a key attribute', update: editAttribute('tree_id', 1000), maxReadsPerSibling: 8 },
  {
    name: 'import the values of an existing entity',
    update: importTree({ treeId: 3, values: { dbh: 30, notes: 'b' } }),
    maxReadsPerSibling: 8,
  },
  { name: 'create an entity', update: importTree({ treeId: 1000, values: { dbh: 30 } }), maxReadsPerSibling: 27 },
]

describe('Record creation and edit performance (big records)', () => {
  beforeAll(async () => {
    survey = await createSurvey()
  })

  describe.each(updates)('$name', ({ update, maxReadsPerSibling }) => {
    it('never scans or copies all the nodes, when the record is modified in place', async () => {
      const { reads, fullVisits } = await countUpdateWork({ size: MORE_TREES, update })
      expect(reads).toBeGreaterThan(0)
      expect(fullVisits).toBe(0)
    })

    // further copies, made from the first one, are not visible here: they are checked by the tests of arena-core
    it('scans or copies the initial nodes only once, when the record is not modified in place', async () => {
      const { fullVisits } = await countUpdateWork({ size: MORE_TREES, update, sideEffect: false })
      expect(fullVisits).toBe(1)
    })

    it('does not depend on the nodes of the other plots', async () => {
      const small = await countUpdateWork({ size: SMALL, update })
      const large = await countUpdateWork({ size: MORE_PLOTS, update })
      // only the plots are read (e.g. to find one by its key), not their trees
      const readsPerPlot = (large.reads - small.reads) / (MORE_PLOTS.plots - SMALL.plots)
      expect(readsPerPlot).toBeLessThanOrEqual(4)
    })

    it('reads a limited number of nodes for every sibling entity', async () => {
      const small = await countUpdateWork({ size: SMALL, update })
      const large = await countUpdateWork({ size: MORE_TREES, update })
      const readsPerSibling = (large.reads - small.reads) / (MORE_TREES.trees - SMALL.trees)
      expect(readsPerSibling).toBeLessThanOrEqual(maxReadsPerSibling)
    })
  })

  it('creates the nodes of a new record with an amount of work proportional to their number', async () => {
    const countCreationReadsPerNode = async (attributesCount: number): Promise<number> => {
      const surveyWithAttributes = await createSurveyWithAttributes(attributesCount)
      const nodes: ArenaRecordNodesMap = {}
      const { proxy, counter } = countWork(nodes)
      await Record.createRootEntity({
        user,
        survey: surveyWithAttributes,
        ...providers,
        record: { ...Record.newRecord(user, '0'), nodes: proxy } as any,
        sideEffect: true,
      })
      const nodesCount = Object.keys(nodes).length
      expect(nodesCount).toBe(attributesCount + 2) // root entity and its key too
      // the new nodes are scanned once, all together
      expect(counter.fullVisits).toBeLessThanOrEqual(1)
      return counter.reads / nodesCount
    }
    const readsPerNodeSmall = await countCreationReadsPerNode(10)
    const readsPerNodeLarge = await countCreationReadsPerNode(100)
    expect(readsPerNodeSmall).toBeGreaterThan(0)
    expect(readsPerNodeLarge).toBeLessThanOrEqual(readsPerNodeSmall * 1.1)
  })
})
