import { RecordsUpdateThread } from '../../../server/modules/record/service/update/thread/recordsUpdateThread'
import IdleTimeoutCache from '../../../server/utils/idleTimeoutCache'

describe('RecordsUpdateThread recordClear', () => {
  const msg = { surveyId: 1, cycle: '0', draft: false, recordUuid: 'r1' }

  test('does not fetch a survey that is not cached', async () => {
    const thread = new RecordsUpdateThread({})
    const fetchSpy = jest.spyOn(thread, 'getOrFetchSurveyData')

    await thread.processRecordClearMsg(msg)

    expect(fetchSpy).not.toHaveBeenCalled()
    expect(thread.surveysDataCache.isEmpty()).toBe(true)
  })

  test('removes the record from a cached survey, and the survey when no records are left', async () => {
    const thread = new RecordsUpdateThread({})
    const recordsCache = new IdleTimeoutCache()
    recordsCache.set('r1', {} as any)
    recordsCache.set('r2', {} as any)
    thread.surveysDataCache.set(thread.getSurveyDataKey(msg), { survey: {} as any, recordsCache })

    await thread.processRecordClearMsg(msg)
    expect(recordsCache.has('r1')).toBe(false)
    expect(thread.surveysDataCache.isEmpty()).toBe(false)

    await thread.processRecordClearMsg({ ...msg, recordUuid: 'r2' })
    expect(thread.surveysDataCache.isEmpty()).toBe(true)
  })
})
