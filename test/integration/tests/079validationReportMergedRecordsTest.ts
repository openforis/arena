import type { ArenaUuid } from '@openforis/arena-core'

import * as Record from '@core/record/record'
import * as NodeDef from '@core/survey/nodeDef'
import * as Survey from '@core/survey/survey'
import * as RecordManager from '@server/modules/record/manager/recordManager'
import * as RecordService from '@server/modules/record/service/recordService'
import * as SurveyManager from '@server/modules/survey/manager/surveyManager'
import * as RB from '../../utils/recordBuilder'
import * as SB from '../../utils/surveyBuilder'
import { getContextUser } from '../config/context'

// a record merged into another one is hidden from the records list: its errors are not in the validation report

const cycle = Survey.cycleOneKey

describe('Validation report: merged records', () => {
  let survey: any = null

  beforeAll(async () => {
    survey = await SB.survey(
      getContextUser(),
      SB.entity(
        'cluster_merged',
        SB.attribute('cluster_merged_no', NodeDef.nodeDefType.integer).key(),
        // left empty: every record has a validation error
        SB.attribute('cluster_merged_required').required()
      )
    ).buildAndStore()
  })

  afterAll(async () => {
    if (survey) await SurveyManager.deleteSurvey(Survey.getId(survey))
  })

  test('errors of merged records are not reported nor counted', async () => {
    const user = getContextUser()
    const surveyId = Survey.getId(survey)
    const recordUuids: ArenaUuid[] = []
    for (const clusterNo of [1, 2]) {
      const record = await /* NOSONAR */ RB.record(
        user,
        survey,
        RB.entity('cluster_merged', RB.attribute('cluster_merged_no', clusterNo))
      ).buildAndStore()
      recordUuids.push(Record.getUuid(record))
    }
    const [targetRecordUuid, sourceRecordUuid] = recordUuids
    const countBefore = await RecordService.countValidationReportItems({ user, surveyId, cycle } as any)

    await RecordManager.updateRecordMergedInto({
      surveyId,
      recordUuid: sourceRecordUuid,
      mergedIntoRecordUuid: targetRecordUuid,
    })

    const list = await RecordService.fetchValidationReport({ user, surveyId, cycle } as any)
    expect(new Set(list.map((item: any) => item.recordUuid))).toEqual(new Set([targetRecordUuid]))
    const countAfter = await RecordService.countValidationReportItems({ user, surveyId, cycle } as any)
    expect(countAfter).toBeGreaterThan(0)
    expect(countAfter).toBeLessThan(countBefore)
  })
})
