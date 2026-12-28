import type { ArenaUuid } from '@openforis/arena-core'

import * as Record from '@core/record/record'
import * as Survey from '@core/survey/survey'
import * as RecordManager from '@server/modules/record/manager/recordManager'
import * as RecordRepository from '@server/modules/record/repository/recordRepository'
import { getContextUser } from '../config/context'

import {
  createSurveyWithUserGroupRecords,
  deleteSurveyWithUserGroupRecords,
  registerUserGroupServiceTest,
  restoreUserGroupService,
} from './_record/userGroupRecordsTestUtils'

// batch step update without record uuids: a user in a user group moves only the records of its own group

describe('Records step update: user group filters', () => {
  let survey: any = null
  let recordUuidsByClusterNo: { [clusterNo: number]: ArenaUuid } = {}
  let userGroupServicePrev: any = null

  beforeAll(async () => {
    userGroupServicePrev = registerUserGroupServiceTest()
    ;({ survey, recordUuidsByClusterNo } = await createSurveyWithUserGroupRecords(getContextUser()))
  })

  afterAll(async () => {
    await deleteSurveyWithUserGroupRecords({ user: getContextUser(), survey })
    restoreUserGroupService(userGroupServicePrev)
  })

  test('only the records of the own user group are moved', async () => {
    const surveyId = Survey.getId(survey)

    const { count } = await RecordManager.updateRecordsStep({
      user: getContextUser(),
      surveyId,
      cycle: Survey.cycleOneKey,
      stepFrom: '1',
      stepTo: '2',
      recordUuids: null,
    })

    expect(count).toBe(1)
    const stepOf = async (clusterNo: number) =>
      Record.getStep(await RecordRepository.fetchRecordByUuid(surveyId, recordUuidsByClusterNo[clusterNo]))
    // control (own group), contractor_a (readable only), contractor_b (other group)
    expect([await stepOf(1), await stepOf(2), await stepOf(3)]).toEqual(['2', '1', '1'])
  })
})
