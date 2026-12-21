import { JobStatus } from '@openforis/arena-core'
import { ClusterBus } from '@openforis/arena-server'

import SurveyUnpublishJob from '../../../server/modules/survey/service/unpublish/surveyUnpublishJob'

describe('SurveyUnpublishJob onEnd', () => {
  let publishSpy

  beforeEach(() => {
    publishSpy = jest.spyOn(ClusterBus, 'publish').mockResolvedValue(undefined)
  })

  afterEach(() => {
    publishSpy.mockRestore()
  })

  const runOnEnd = async (status: JobStatus) => {
    const job = new SurveyUnpublishJob({ surveyId: 1 })
    ;(job as any).status = status
    await (job as any).onEnd()
  }

  test('clears the survey from the records thread cache when succeeded', async () => {
    await runOnEnd(JobStatus.succeeded)

    expect(publishSpy).toHaveBeenCalledTimes(1)
    expect(publishSpy).toHaveBeenCalledWith(
      expect.objectContaining({ eventType: 'surveyClear', message: expect.objectContaining({ surveyId: 1 }) })
    )
  })

  test('does not clear it when failed', async () => {
    await runOnEnd(JobStatus.failed)

    expect(publishSpy).not.toHaveBeenCalled()
  })
})
