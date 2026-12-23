import type { ArenaUuid } from '@openforis/arena-core'

import { Schemata } from '@common/model/db'
import * as A from '@core/arena'
import * as Node from '@core/record/node'
import * as Record from '@core/record/record'
import * as NodeDef from '@core/survey/nodeDef'
import * as Survey from '@core/survey/survey'
import { db } from '@server/db/db'
import * as RecordManager from '@server/modules/record/manager/recordManager'
import * as SurveyManager from '@server/modules/survey/manager/surveyManager'
import AllSurveysDataMigrationJob from '@server/modules/survey/service/dataMigration/allSurveysDataMigrationJob'
import { getCurrentAppVersionStamp } from '@server/modules/survey/service/dataMigration/surveyDataMigrationSteps'
import * as RB from '../../utils/recordBuilder'
import * as SB from '../../utils/surveyBuilder'
import { getContextUser } from '../config/context'

const { nodeDefType } = NodeDef

// runs the boot data migration job on a survey stamped 3.1.2 with node meta dictionaries in the legacy format
describe('Node meta dictionaries by node def id: survey data migration job', () => {
  let survey
  let surveyId: number
  let schema: string
  const records = []
  const defUuidByName: Record<string, ArenaUuid> = {}
  const defIdByName: Record<string, string> = {}

  const getNodes = (record, name: string) => Record.getNodesByDefUuid(defUuidByName[name])(record)

  const setStoredMeta = (nodeUuid: ArenaUuid, meta: object) =>
    db.none(`UPDATE ${schema}.node SET meta = $1::jsonb WHERE uuid = $2`, [meta, nodeUuid])

  const fetchStoredMetaByUuid = async (): Promise<Record<ArenaUuid, object>> =>
    Object.fromEntries(await db.map(`SELECT uuid, meta FROM ${schema}.node`, [], (row) => [row.uuid, row.meta]))

  const fetchNodeTableFileNode = () =>
    db.one(`SELECT pg_relation_filenode($1::regclass)::text AS filenode`, [`${schema}.node`], A.prop('filenode'))

  // meta of a node read back through the record, without the hierarchy (rebuilt when reading the nodes)
  const fetchNodeMeta = async (recordUuid: ArenaUuid, nodeUuid: ArenaUuid) => {
    const record = await RecordManager.fetchRecordAndNodesByUuid({ surveyId, recordUuid })
    return A.dissoc(Node.metaKeys.hierarchy, Node.getMeta(Record.getNodeByUuid(nodeUuid)(record)))
  }

  // legacy meta (by node def uuid) of the cluster node and of the plot nodes of a record
  const legacyClusterMeta = () => ({
    childApplicability: { [defUuidByName.notes]: false, [defUuidByName.plot_count]: true },
    cVis: { [defUuidByName.notes]: false },
    childrenMinCount: { [defUuidByName.plot]: 1 },
    childrenMaxCount: { [defUuidByName.plot]: 3 },
  })
  const legacyPlotMeta = () => ({
    childApplicability: { [defUuidByName.remarks]: false },
    cEdit: { [defUuidByName.tree_count]: false },
    cReq: { [defUuidByName.tree_count]: true, [defUuidByName.remarks]: false },
  })

  beforeAll(async () => {
    const user = getContextUser()
    survey = await SB.survey(
      user,
      SB.entity(
        'cluster_mig',
        SB.attribute('cluster_mig_id', nodeDefType.integer).key(),
        SB.attribute('plot_count', nodeDefType.integer),
        SB.attribute('notes', nodeDefType.text),
        SB.entity(
          'plot',
          SB.attribute('plot_id', nodeDefType.integer).key(),
          SB.attribute('tree_count', nodeDefType.integer),
          SB.attribute('remarks', nodeDefType.text)
        ).multiple()
      )
    ).buildAndStore()
    surveyId = Survey.getId(survey)
    schema = Schemata.getSchemaSurvey(surveyId)

    for (const [uuid, id] of await db.map(`SELECT uuid::text, id::text FROM ${schema}.node_def`, [], (row) => [
      row.uuid,
      row.id,
    ])) {
      const name = NodeDef.getName(Survey.getNodeDefByUuid(uuid)(survey))
      defUuidByName[name] = uuid
      defIdByName[name] = id
    }

    for (const clusterId of [1, 2]) {
      const record = await RB.record(
        user,
        survey,
        RB.entity(
          'cluster_mig',
          RB.attribute('cluster_mig_id', clusterId),
          RB.attribute('plot_count', 2),
          RB.entity('plot', RB.attribute('plot_id', 1), RB.attribute('tree_count', 10)),
          RB.entity('plot', RB.attribute('plot_id', 2), RB.attribute('tree_count', 20))
        )
      ).buildAndStore()
      records.push(record)
    }

    // data as stored before 3.1.3: dictionaries by node def uuid under the legacy keys
    for (const record of records) {
      await setStoredMeta(Node.getUuid(Record.getRootNode(record)), legacyClusterMeta())
      for (const plot of getNodes(record, 'plot')) {
        await setStoredMeta(Node.getUuid(plot), legacyPlotMeta())
      }
      const [treeCount] = getNodes(record, 'tree_count')
      await setStoredMeta(Node.getUuid(treeCount), { defaultValueApplied: true })
    }
    await db.none(`UPDATE survey SET app_version = '3.1.2' WHERE id = $1`, [surveyId])
  })

  afterAll(async () => {
    if (surveyId) await SurveyManager.deleteSurvey(surveyId)
  })

  test('converts the dictionaries, stamps the survey and rewrites the node table', async () => {
    const nodesCountBefore = await db.one(`SELECT count(*)::int AS count FROM ${schema}.node`, [], A.prop('count'))
    const fileNodeBefore = await fetchNodeTableFileNode()

    const job = new AllSurveysDataMigrationJob({ user: getContextUser() })
    await job.start()

    expect(job.isSucceeded()).toBe(true)
    expect(job.result.surveyIdsWithErrors).not.toContain(surveyId)
    expect(await db.one(`SELECT app_version FROM survey WHERE id = $1`, [surveyId], (row) => row.app_version)).toBe(
      getCurrentAppVersionStamp()
    )

    // VACUUM FULL (after commit) rewrites the table into a new file, keeping every row
    expect(await fetchNodeTableFileNode()).not.toBe(fileNodeBefore)
    expect(await db.one(`SELECT count(*)::int AS count FROM ${schema}.node`, [], A.prop('count'))).toBe(
      nodesCountBefore
    )

    const storedMetaByUuid = await fetchStoredMetaByUuid()
    for (const record of records) {
      const recordUuid = Record.getUuid(record)
      const clusterUuid = Node.getUuid(Record.getRootNode(record))
      expect(storedMetaByUuid[clusterUuid]).toEqual({
        cA: { [defIdByName.notes]: false },
        cV: { [defIdByName.notes]: false },
        cMin: { [defIdByName.plot]: 1 },
        cMax: { [defIdByName.plot]: 3 },
      })
      expect(await fetchNodeMeta(recordUuid, clusterUuid)).toEqual({
        childApplicability: { [defUuidByName.notes]: false },
        cVis: { [defUuidByName.notes]: false },
        childrenMinCount: { [defUuidByName.plot]: 1 },
        childrenMaxCount: { [defUuidByName.plot]: 3 },
      })

      for (const plot of getNodes(record, 'plot')) {
        const plotUuid = Node.getUuid(plot)
        expect(storedMetaByUuid[plotUuid]).toEqual({
          cA: { [defIdByName.remarks]: false },
          cE: { [defIdByName.tree_count]: false },
          cR: { [defIdByName.tree_count]: true },
        })
        expect(await fetchNodeMeta(recordUuid, plotUuid)).toEqual({
          childApplicability: { [defUuidByName.remarks]: false },
          cEdit: { [defUuidByName.tree_count]: false },
          cReq: { [defUuidByName.tree_count]: true },
        })
      }

      const [treeCount] = getNodes(record, 'tree_count')
      expect(storedMetaByUuid[Node.getUuid(treeCount)]).toEqual({ dV: true })
      expect(await fetchNodeMeta(recordUuid, Node.getUuid(treeCount))).toEqual({ defaultValueApplied: true })
    }
  }, 60_000) // the job migrates every survey left behind in the test db
})
