import fs from 'node:fs'
import path from 'node:path'

import type { ArenaUuid } from '@openforis/arena-core'

import { Schemata } from '@common/model/db'
import * as A from '@core/arena'
import * as Node from '@core/record/node'
import * as Record from '@core/record/record'
import * as NodeDef from '@core/survey/nodeDef'
import * as Survey from '@core/survey/survey'
import { uuidv4 } from '@core/uuid'
import { db } from '@server/db/db'
import * as RecordManager from '@server/modules/record/manager/recordManager'
import * as NodeRepository from '@server/modules/record/repository/nodeRepository'
import * as SurveyManager from '@server/modules/survey/manager/surveyManager'
import * as SB from '../../utils/surveyBuilder'
import { getContextUser } from '../config/context'

const { nodeDefType } = NodeDef

describe('Node meta dictionaries stored by node def id', () => {
  let survey
  let surveyId: number
  let notesDefUuid: ArenaUuid
  let plotCountDefUuid: ArenaUuid
  let notesDefId: string
  let plotCountDefId: string

  const fetchStoredMeta = (nodeUuid: ArenaUuid) =>
    db.one(`SELECT meta FROM ${Schemata.getSchemaSurvey(surveyId)}.node WHERE uuid = $1`, [nodeUuid], (row) => row.meta)

  const setStoredMeta = (nodeUuid: ArenaUuid, meta: object) =>
    db.none(`UPDATE ${Schemata.getSchemaSurvey(surveyId)}.node SET meta = $1::jsonb WHERE uuid = $2`, [meta, nodeUuid])

  const fetchRootNode = async (recordUuid: ArenaUuid) => {
    const record = await RecordManager.fetchRecordAndNodesByUuid({ surveyId, recordUuid })
    return Record.getRootNode(record)
  }

  // meta of the root node read from the db, without the hierarchy (rebuilt when reading the nodes)
  const fetchRootNodeMeta = async (recordUuid: ArenaUuid) =>
    A.dissoc(Node.metaKeys.hierarchy, Node.getMeta(await fetchRootNode(recordUuid)))

  const insertRecordWithRootNode = async (meta: object) => {
    const user = getContextUser()
    const record = await RecordManager.insertRecord(user, surveyId, Record.newRecord(user, Survey.cycleOneKey), true)
    const recordUuid = Record.getUuid(record)
    const rootNode = Node.assocMeta(meta)(Node.newNode(NodeDef.getUuid(Survey.getNodeDefRoot(survey)), recordUuid))
    await RecordManager.insertNodesInBatch({ user, surveyId, nodes: [rootNode] })
    return { recordUuid, rootNodeUuid: Node.getUuid(rootNode) }
  }

  beforeAll(async () => {
    survey = await SB.survey(
      getContextUser(),
      SB.entity(
        'cluster_meta_ids',
        SB.attribute('cluster_meta_ids_id', nodeDefType.integer).key(),
        SB.attribute('plot_count', nodeDefType.integer),
        SB.attribute('notes', nodeDefType.text)
      )
    ).buildAndStore()
    surveyId = Survey.getId(survey)
    notesDefUuid = NodeDef.getUuid(Survey.getNodeDefByName('notes')(survey))
    plotCountDefUuid = NodeDef.getUuid(Survey.getNodeDefByName('plot_count')(survey))
    const idByUuid = Object.fromEntries(
      await db.map(
        `SELECT id::text AS id, uuid::text AS uuid FROM ${Schemata.getSchemaSurvey(surveyId)}.node_def`,
        [],
        (row) => [row.uuid, row.id]
      )
    )
    notesDefId = idByUuid[notesDefUuid]
    plotCountDefId = idByUuid[plotCountDefUuid]
  })

  afterAll(async () => {
    if (surveyId) await SurveyManager.deleteSurvey(surveyId)
  })

  test('stores the dictionaries by node def id and reads them back by uuid', async () => {
    const { recordUuid, rootNodeUuid } = await insertRecordWithRootNode({
      childApplicability: { [notesDefUuid]: false, [plotCountDefUuid]: true },
      cVis: { [notesDefUuid]: false },
      childrenMaxCount: { [plotCountDefUuid]: 3 },
    })

    expect(await fetchStoredMeta(rootNodeUuid)).toEqual({
      cA: { [notesDefId]: false },
      cV: { [notesDefId]: false },
      cMax: { [plotCountDefId]: 3 },
    })
    expect(await fetchRootNodeMeta(recordUuid)).toEqual({
      childApplicability: { [notesDefUuid]: false },
      cVis: { [notesDefUuid]: false },
      childrenMaxCount: { [plotCountDefUuid]: 3 },
    })
  })

  test('merges a partial meta update into the stored dictionaries', async () => {
    const { rootNodeUuid } = await insertRecordWithRootNode({ childApplicability: { [notesDefUuid]: false } })

    const nodeUpdated = await NodeRepository.updateNode({
      surveyId,
      nodeUuid: rootNodeUuid,
      meta: { cEdit: { [plotCountDefUuid]: false } },
      draft: true,
    })
    expect(await fetchStoredMeta(rootNodeUuid)).toEqual({
      cA: { [notesDefId]: false },
      cE: { [plotCountDefId]: false },
    })
    expect(Node.getMeta(nodeUpdated)).toMatchObject({
      childApplicability: { [notesDefUuid]: false },
      cEdit: { [plotCountDefUuid]: false },
    })

    // an emptied dictionary is removed, also when stored under the legacy key
    await setStoredMeta(rootNodeUuid, { childApplicability: { [notesDefUuid]: false }, cA: { [notesDefId]: false } })
    await NodeRepository.updateNode({
      surveyId,
      nodeUuid: rootNodeUuid,
      meta: { childApplicability: {} },
      draft: true,
      reloadNode: false,
    })
    expect(await fetchStoredMeta(rootNodeUuid)).toEqual({})
  })

  test('reads the legacy dictionaries (by uuid), which win over the stored ones', async () => {
    const { recordUuid, rootNodeUuid } = await insertRecordWithRootNode({})
    await setStoredMeta(rootNodeUuid, {
      childApplicability: { [plotCountDefUuid]: false },
      cA: { [notesDefId]: false },
      cV: { [notesDefId]: false },
    })
    expect(await fetchRootNodeMeta(recordUuid)).toEqual({
      childApplicability: { [plotCountDefUuid]: false },
      cVis: { [notesDefUuid]: false },
    })
  })

  test('migration moves the legacy dictionaries (indexed by node def id) and flags under the short keys', async () => {
    const { recordUuid, rootNodeUuid } = await insertRecordWithRootNode({})
    await setStoredMeta(rootNodeUuid, {
      childApplicability: { [notesDefUuid]: false, [plotCountDefUuid]: true, [uuidv4()]: false },
      cA: { [plotCountDefId]: false },
      cVis: { [notesDefUuid]: false },
      cReq: { [plotCountDefUuid]: true, [notesDefUuid]: false },
      childrenMinCount: { [plotCountDefUuid]: 0 },
      cEdit: {},
      defaultValueApplied: true,
      qualifierValueApplied: false,
    })

    expect(await NodeRepository.migrateNodeMetaToStoredKeys({ surveyId })).toBeGreaterThanOrEqual(1)

    expect(await fetchStoredMeta(rootNodeUuid)).toEqual({
      cA: { [notesDefId]: false },
      cV: { [notesDefId]: false },
      cR: { [plotCountDefId]: true },
      cMin: { [plotCountDefId]: 0 },
      dV: true,
    })
    expect(await fetchRootNodeMeta(recordUuid)).toEqual({
      childApplicability: { [notesDefUuid]: false },
      cVis: { [notesDefUuid]: false },
      cReq: { [plotCountDefUuid]: true },
      childrenMinCount: { [plotCountDefUuid]: 0 },
      defaultValueApplied: true,
    })

    // nothing left to migrate
    expect(await NodeRepository.migrateNodeMetaToStoredKeys({ surveyId })).toBe(0)
  })

  test('stores the node def id of the nodes, without exposing it when reading them', async () => {
    const { recordUuid, rootNodeUuid } = await insertRecordWithRootNode({})
    const schema = Schemata.getSchemaSurvey(surveyId)
    const rootDefUuid = NodeDef.getUuid(Survey.getNodeDefRoot(survey))
    const rootDefId = await db.one(
      `SELECT id::text AS id FROM ${schema}.node_def WHERE uuid = $1`,
      [rootDefUuid],
      A.prop('id')
    )

    expect(
      await db.one(`SELECT node_def_id::text AS id FROM ${schema}.node WHERE uuid = $1`, [rootNodeUuid], A.prop('id'))
    ).toBe(rootDefId)

    const rootNode = await fetchRootNode(recordUuid)
    expect(Node.getNodeDefUuid(rootNode)).toBe(rootDefUuid)
    expect(rootNode).not.toHaveProperty('nodeDefId')
    expect(rootNode).not.toHaveProperty('node_def_id')

    // filters by node def uuid use node_def_id
    await NodeRepository.deleteNodesByNodeDefUuids(surveyId, [rootDefUuid])
    expect(await db.oneOrNone(`SELECT 1 FROM ${schema}.node WHERE uuid = $1`, [rootNodeUuid])).toBeNull()
  })

  test('down script restores the legacy dictionaries (indexed by node def uuid) and flags', async () => {
    const { recordUuid, rootNodeUuid } = await insertRecordWithRootNode({
      childApplicability: { [notesDefUuid]: false },
      childrenMaxCount: { [plotCountDefUuid]: 3 },
      defaultValueApplied: true,
    })
    await db.none(`UPDATE survey SET app_version = '3.1.3' WHERE id = $1`, [surveyId])

    // the down script stamps every survey of the db: restore the others, so they aren't migrated again by later tests
    const otherSurveysAppVersions = await db.any(`SELECT id, app_version FROM survey WHERE id <> $1`, [surveyId])
    try {
      await db.none(fs.readFileSync(path.resolve(process.cwd(), 'docs', 'node-meta-node-def-ids-down.sql'), 'utf8'))
    } finally {
      for (const { id, app_version: appVersion } of otherSurveysAppVersions) {
        await db.none(`UPDATE survey SET app_version = $1 WHERE id = $2`, [appVersion, id])
      }
    }

    const storedMeta = {
      childApplicability: { [notesDefUuid]: false },
      childrenMaxCount: { [plotCountDefUuid]: 3 },
      defaultValueApplied: true,
    }
    expect(await fetchStoredMeta(rootNodeUuid)).toEqual(storedMeta)
    expect(await fetchRootNodeMeta(recordUuid)).toEqual(storedMeta)
    expect(await db.one(`SELECT app_version FROM survey WHERE id = $1`, [surveyId], (row) => row.app_version)).toBe(
      '3.1.2'
    )
  })
})
