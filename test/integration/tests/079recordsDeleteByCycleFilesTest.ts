import * as Record from '@core/record/record'
import * as NodeDef from '@core/survey/nodeDef'
import * as Survey from '@core/survey/survey'
import * as SurveyFile from '@core/survey/surveyFile'
import { uuidv4 } from '@core/uuid'
import * as RecordManager from '@server/modules/record/manager/recordManager'
import * as SurveyFileManager from '@server/modules/survey/manager/surveyFileManager'
import * as SurveyManager from '@server/modules/survey/manager/surveyManager'
import * as RB from '../../utils/recordBuilder'
import * as SB from '../../utils/surveyBuilder'
import { getContextUser } from '../config/context'

// records deleted by cycle (Collect import "delete all records", cycle removed at publish) release their files

describe('Records delete by cycle: files', () => {
  let survey: any = null

  beforeAll(async () => {
    survey = await SB.survey(
      getContextUser(),
      SB.entity('cluster_del_cycle', SB.attribute('cluster_del_cycle_no', NodeDef.nodeDefType.integer).key())
    ).buildAndStore()
  })

  afterAll(async () => {
    if (survey) await SurveyManager.deleteSurvey(Survey.getId(survey))
  })

  test('files of the deleted records are marked as deleted', async () => {
    const surveyId = Survey.getId(survey)
    const record = await RB.record(
      getContextUser(),
      survey,
      RB.entity('cluster_del_cycle', RB.attribute('cluster_del_cycle_no', 1))
    ).buildAndStore()

    const fileUuid = uuidv4()
    const file = SurveyFile.createFile({
      uuid: fileUuid,
      name: 'file.txt',
      size: 4,
      content: Buffer.from('test'),
      recordUuid: Record.getUuid(record),
      nodeUuid: uuidv4(),
      type: SurveyFile.SurveyFileType.recordAttachment,
    })
    await SurveyFileManager.insertFile(surveyId, file)

    const deletedRecordUuids = await RecordManager.deleteRecordsByCycles(surveyId, [Survey.cycleOneKey])

    expect(deletedRecordUuids).toEqual([Record.getUuid(record)])
    expect(SurveyFile.isDeleted(await SurveyFileManager.fetchFileSummaryByUuid(surveyId, fileUuid))).toBe(true)
  })
})
