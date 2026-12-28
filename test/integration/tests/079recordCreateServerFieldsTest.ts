import * as Record from '@core/record/record'
import * as RecordStep from '@core/record/recordStep'
import * as NodeDef from '@core/survey/nodeDef'
import * as Survey from '@core/survey/survey'
import * as User from '@core/user/user'
import * as RecordRepository from '@server/modules/record/repository/recordRepository'
import * as RecordService from '@server/modules/record/service/recordService'
import * as SurveyManager from '@server/modules/survey/manager/surveyManager'
import * as SB from '../../utils/surveyBuilder'
import { getContextUser } from '../config/context'

// a record created through the API takes owner, step, dates and merge state from the server, not from the request

describe('Record create: server-side fields', () => {
  let survey: any = null

  beforeAll(async () => {
    survey = await SB.survey(
      getContextUser(),
      SB.entity('cluster_create', SB.attribute('cluster_create_id', NodeDef.nodeDefType.integer).key())
    ).buildAndStore()
  })

  afterAll(async () => {
    if (survey) await SurveyManager.deleteSurvey(Survey.getId(survey))
  })

  test('step, merged-into, dates and owner sent by the client are ignored', async () => {
    const user = getContextUser()
    const surveyId = Survey.getId(survey)
    const cycle = Survey.cycleOneKey

    const otherRecord = Record.newRecord(user, cycle)
    await RecordService.createRecord({ user, surveyId, recordToCreate: otherRecord })

    const recordToCreate = {
      ...Record.newRecord(user, cycle, false, '2000-01-01T00:00:00.000Z', '3'),
      [Record.keys.ownerUuid]: 'f0000000-0000-4000-8000-000000000000',
      [Record.keys.mergedIntoRecordUuid]: Record.getUuid(otherRecord),
    }
    await RecordService.createRecord({ user, surveyId, recordToCreate })

    const recordDb = await RecordRepository.fetchRecordByUuid(surveyId, Record.getUuid(recordToCreate))
    expect(Record.getStep(recordDb)).toBe(RecordStep.getDefaultStep())
    expect(Record.getMergedIntoRecordUuid(recordDb)).toBeFalsy()
    expect(Record.getOwnerUuid(recordDb)).toBe(User.getUuid(user))
    expect(new Date(Record.getDateCreated(recordDb)).getFullYear()).toBeGreaterThan(2000)
    expect(Record.getCycle(recordDb)).toBe(cycle)
  })
})
