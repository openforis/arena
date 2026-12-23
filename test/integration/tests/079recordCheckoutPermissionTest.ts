import type { ArenaUuid } from '@openforis/arena-core'

import * as AuthGroup from '@core/auth/authGroup'
import * as Record from '@core/record/record'
import * as NodeDef from '@core/survey/nodeDef'
import * as Survey from '@core/survey/survey'
import { uuidv4 } from '@core/uuid'
import * as RecordManager from '@server/modules/record/manager/recordManager'
import * as RecordService from '@server/modules/record/service/recordService'
import * as SurveyManager from '@server/modules/survey/manager/surveyManager'
import * as SB from '../../utils/surveyBuilder'
import { getContextUser } from '../config/context'

// the checkout of an empty record or of a preview deletes it: only for the preview owner or a user who can edit it

const cycle = Survey.cycleOneKey

let survey: any = null
let surveyId: number

const getAdmin = () => getContextUser()

// another user of the survey, with the data editor role (can edit only own records)
const getOtherDataEditor = () => {
  const dataEditorGroup = Survey.getAuthGroupByName(AuthGroup.groupNames.dataEditor)(Survey.getSurveyInfo(survey))
  return { ...getAdmin(), uuid: uuidv4(), authGroups: [dataEditorGroup] }
}

const insertEmptyRecord = async ({ preview = false } = {}) => {
  const record = Record.newRecord(getAdmin(), cycle, preview)
  await RecordManager.insertRecord(getAdmin(), surveyId, record, true)
  return Record.getUuid(record)
}

const recordExists = async (recordUuid: ArenaUuid) =>
  Boolean(
    await RecordManager.fetchRecordSummary({ surveyId, recordUuid, includeRootKeyValues: false, includePreview: true })
  )

describe('Record checkout permission', () => {
  beforeAll(async () => {
    survey = await SB.survey(
      getAdmin(),
      SB.entity('cluster', SB.attribute('cluster_no', NodeDef.nodeDefType.integer).key())
    ).buildAndStore()
    surveyId = Survey.getId(survey)
  })

  afterAll(async () => {
    if (survey) await SurveyManager.deleteSurvey(surveyId)
  })

  test('the checkout of another user does not delete an empty record', async () => {
    const recordUuid = await insertEmptyRecord()

    await RecordService.checkOut(null, getOtherDataEditor(), surveyId, recordUuid)
    expect(await recordExists(recordUuid)).toBe(true)

    await RecordService.checkOut(null, getAdmin(), surveyId, recordUuid)
    expect(await recordExists(recordUuid)).toBe(false)
  })

  test('the checkout of another user does not delete a preview record', async () => {
    const recordUuid = await insertEmptyRecord({ preview: true })

    await RecordService.checkOut(null, getOtherDataEditor(), surveyId, recordUuid)
    expect(await recordExists(recordUuid)).toBe(true)

    await RecordService.checkOut(null, getAdmin(), surveyId, recordUuid)
    expect(await recordExists(recordUuid)).toBe(false)
  })
})
