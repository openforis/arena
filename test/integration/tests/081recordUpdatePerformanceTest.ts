import type { ArenaRecord, ArenaRecordNode, ArenaSurvey, ArenaUuid } from '@openforis/arena-core'

import * as Node from '@core/record/node'
import * as Record from '@core/record/record'
import * as NodeDef from '@core/survey/nodeDef'
import * as NodeDefExpression from '@core/survey/nodeDefExpression'
import * as Survey from '@core/survey/survey'
import * as RecordManager from '@server/modules/record/manager/recordManager'
import * as SurveyManager from '@server/modules/survey/manager/surveyManager'
import { countQueries, type QueriesWork } from '../../utils/queryCounter'
import * as RB from '../../utils/recordBuilder'
import * as RecordUtils from '../../utils/recordUtils'
import * as SB from '../../utils/surveyBuilder'
import { getContextUser } from '../config/context'

/**
 * Guards against performance regressions of the record creation and edit: the DB queries (and the rows read)
 * must not increase with the number of nodes of the record.
 * The work done in memory is checked by the unit test 616recordPerformance.
 */

type RecordSize = { plots: number; trees: number }

const SMALL: RecordSize = { plots: 1, trees: 4 }
const LARGE: RecordSize = { plots: 3, trees: 12 }

const { integer, decimal, text } = NodeDef.nodeDefType
const rootName = 'cluster_performance'

const expr = (expression: string) => NodeDefExpression.createExpression({ expression })

const createSurveyWithTrees = (): Promise<ArenaSurvey> =>
  SB.survey(
    getContextUser(),
    SB.entity(
      rootName,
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
          SB.attribute('notes', text)
        ).multiple()
      ).multiple()
    )
  ).buildAndStore()

const createSurveyWithAttributes = (attributesCount: number): Promise<ArenaSurvey> =>
  SB.survey(
    getContextUser(),
    SB.entity(
      `${rootName}_${attributesCount}`,
      SB.attribute('cluster_id', integer).key(),
      ...Array.from({ length: attributesCount }, (_, index) => SB.attribute(`attribute_${index}`, text))
    )
  ).buildAndStore()

let survey: ArenaSurvey = null
let recordSmall: ArenaRecord = null
let recordLarge: ArenaRecord = null

const createRecord = ({ clusterId, size }: { clusterId: number; size: RecordSize }): Promise<ArenaRecord> =>
  RB.record(
    getContextUser(),
    survey,
    RB.entity(
      rootName,
      RB.attribute('cluster_id', clusterId),
      ...Array.from({ length: size.plots }, (_p, plotIndex) =>
        RB.entity(
          'plot',
          RB.attribute('plot_id', plotIndex + 1),
          ...Array.from({ length: size.trees }, (_t, treeIndex) =>
            RB.entity('tree', RB.attribute('tree_id', treeIndex + 1), RB.attribute('dbh', 20))
          )
        )
      )
    )
  ).buildAndStore()

const findNode = (record: ArenaRecord, path: string): ArenaRecordNode =>
  RecordUtils.findNodeByPath(`${rootName}/${path}`)(survey, record)

const persistNode = (record: ArenaRecord, node: ArenaRecordNode) =>
  RecordManager.persistNode({ user: getContextUser(), survey, record, node, lang: 'en' })

const editNode = (path: string, value: unknown) => (record: ArenaRecord) =>
  persistNode(record, Node.assocValue(value)(findNode(record, path)))

// a different key for every record: duplicate keys need more queries
const editRecordKey = (record: ArenaRecord) => editNode('cluster_id', record === recordSmall ? 101 : 102)(record)

const addTree = (record: ArenaRecord) => {
  const treeDefUuid: ArenaUuid = NodeDef.getUuid(Survey.getNodeDefByName('tree')(survey))
  return persistNode(record, Node.newNode(treeDefUuid, Record.getUuid(record), findNode(record, 'plot[0]')))
}

const deleteTree = (record: ArenaRecord) =>
  RecordManager.deleteNode({
    user: getContextUser(),
    survey,
    record,
    nodeUuid: Node.getUuid(findNode(record, 'plot[0]/tree[2]')),
    lang: 'en',
  })

const fetchRecord = (record: ArenaRecord) =>
  RecordManager.fetchRecordAndNodesByUuid({ surveyId: Survey.getId(survey), recordUuid: Record.getUuid(record) })

const countWork = async (run: () => Promise<unknown>): Promise<QueriesWork> => {
  const { queries, rows } = await countQueries(run)
  expect(queries).toBeGreaterThan(0)
  return { queries, rows }
}

describe('Record creation and edit performance: DB queries', () => {
  beforeAll(async () => {
    survey = await createSurveyWithTrees()
    recordSmall = await createRecord({ clusterId: 1, size: SMALL })
    recordLarge = await createRecord({ clusterId: 2, size: LARGE })
  }, 60000)

  afterAll(async () => {
    if (survey) await SurveyManager.deleteSurvey(Survey.getId(survey))
  })

  // the records passed to the updates are the initial ones: every test starts from the same nodes in memory
  test.each([
    ['edit an attribute without dependents', editNode('plot[0]/tree[1]/notes', 'test')],
    ['edit an attribute with dependents', editNode('plot[0]/tree[1]/dbh', 50)],
    ['edit a key attribute', editNode('plot[0]/tree[1]/tree_id', 100)],
    ['edit a record key attribute', editRecordKey],
    ['add an entity', addTree],
    ['delete an entity', deleteTree],
  ])('%s: same queries and rows with more nodes in the record', async (_name, update) => {
    const small = await countWork(() => update(recordSmall))
    const large = await countWork(() => update(recordLarge))
    expect(large).toEqual(small)
  })

  test('fetch a record: same queries with more nodes in the record', async () => {
    const small = await countWork(() => fetchRecord(recordSmall))
    const large = await countWork(() => fetchRecord(recordLarge))
    expect(large.queries).toBe(small.queries)
  })

  test('create a record: same queries with more attributes in the survey', async () => {
    const countCreationQueries = async (attributesCount: number): Promise<number> => {
      const surveyWithAttributes = await createSurveyWithAttributes(attributesCount)
      try {
        const { queries } = await countWork(() =>
          RecordUtils.insertAndInitRecord(getContextUser(), surveyWithAttributes)
        )
        return queries
      } finally {
        await SurveyManager.deleteSurvey(Survey.getId(surveyWithAttributes))
      }
    }
    const queriesSmall = await countCreationQueries(2)
    const queriesLarge = await countCreationQueries(20)
    expect(queriesLarge).toBe(queriesSmall)
  })
})
