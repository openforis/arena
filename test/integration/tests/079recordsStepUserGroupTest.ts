import { ServiceRegistry } from '@openforis/arena-core'
import { ServerServiceType } from '@openforis/arena-server'

import * as Record from '@core/record/record'
import * as NodeDef from '@core/survey/nodeDef'
import * as Survey from '@core/survey/survey'
import * as User from '@core/user/user'
import { db } from '@server/db/db'
import * as RecordManager from '@server/modules/record/manager/recordManager'
import * as RecordRepository from '@server/modules/record/repository/recordRepository'
import * as SurveyManager from '@server/modules/survey/manager/surveyManager'
import * as RB from '../../utils/recordBuilder'
import * as SB from '../../utils/surveyBuilder'
import { getContextUser } from '../config/context'

// batch step change without record uuids: a user restricted to a user group moves only the records of that group

const cycle = Survey.cycleOneKey

const parseGroup = (row: any) => ({ uuid: row.uuid, surveyUuid: row.survey_uuid, props: row.props })

// minimal user group service (registered by ArenaServer.init when the server runs)
const userGroupServiceTest = {
  getAll: ({ surveyUuid }: any, client: any = db) =>
    client.map(`SELECT * FROM user_group WHERE survey_uuid = $1`, [surveyUuid], parseGroup),
  getManyByUser: ({ userUuid, surveyUuid }: any, client: any = db) =>
    client.map(
      `SELECT g.* FROM user_group g JOIN user_group_user gu ON gu.group_uuid = g.uuid
      WHERE gu.user_uuid = $1 AND g.survey_uuid = $2`,
      [userUuid, surveyUuid],
      parseGroup
    ),
}

describe('Records step change: user group qualifiers', () => {
  let survey: any = null
  let userGroupServicePrev: any = null
  let recordTeamAUuid: string
  let recordTeamBUuid: string

  beforeAll(async () => {
    const registry = ServiceRegistry.getInstance()
    try {
      userGroupServicePrev = registry.getService(ServerServiceType.userGroup)
    } catch {
      userGroupServicePrev = null
    }
    registry.registerService(ServerServiceType.userGroup, userGroupServiceTest)

    const user = getContextUser()
    survey = await SB.survey(
      user,
      SB.entity(
        'cluster_step',
        SB.attribute('cluster_step_no', NodeDef.nodeDefType.integer).key(),
        SB.attribute('team', NodeDef.nodeDefType.text).prop(NodeDef.propKeys.qualifier, true)
      )
    ).buildAndStore()

    const recordUuids: string[] = []
    for (const [clusterNo, team] of [
      [1, 'team_a'],
      [2, 'team_b'],
    ]) {
      const record = await /* NOSONAR */ RB.record(
        user,
        survey,
        RB.entity('cluster_step', RB.attribute('cluster_step_no', clusterNo), RB.attribute('team', team))
      ).buildAndStore()
      recordUuids.push(Record.getUuid(record))
    }
    ;[recordTeamAUuid, recordTeamBUuid] = recordUuids

    const groupUuid = await db.one(
      `INSERT INTO user_group (survey_uuid, props) VALUES ($1, $2::jsonb) RETURNING uuid`,
      [Survey.getUuid(survey), { name: 'team_a', qualifiers: [{ name: 'team', value: 'team_a' }] }],
      (row: { uuid: string }) => row.uuid
    )
    await db.none(`INSERT INTO user_group_user (user_uuid, group_uuid) VALUES ($1, $2)`, [
      User.getUuid(user),
      groupUuid,
    ])
  })

  afterAll(async () => {
    await db.none(`DELETE FROM user_group_user WHERE user_uuid = $1`, [User.getUuid(getContextUser())])
    if (survey) await SurveyManager.deleteSurvey(Survey.getId(survey))
    if (userGroupServicePrev) {
      ServiceRegistry.getInstance().registerService(ServerServiceType.userGroup, userGroupServicePrev)
    }
  })

  test('records of other user groups are not moved', async () => {
    const surveyId = Survey.getId(survey)

    const { count } = await RecordManager.updateRecordsStep({
      user: getContextUser(),
      surveyId,
      cycle,
      stepFrom: '1',
      stepTo: '2',
      recordUuids: null,
    })

    expect(count).toBe(1)
    const stepOf = async (recordUuid: string) =>
      Record.getStep(await RecordRepository.fetchRecordByUuid(surveyId, recordUuid))
    expect(await stepOf(recordTeamAUuid)).toBe('2')
    expect(await stepOf(recordTeamBUuid)).toBe('1')
  })
})
