import { jobTypes, loadJobClass } from '../../../server/job/jobCreator'

describe('jobCreator', () => {
  test.each(jobTypes)('loads the class of the job type %s', async (jobType) => {
    const JobClass = await loadJobClass(jobType)

    expect((JobClass as unknown as { type: string }).type).toBe(jobType)
  })

  test('fails with an unknown job type', async () => {
    await expect(loadJobClass('UnknownJob')).rejects.toThrow('Unknown job type: UnknownJob')
  })
})
