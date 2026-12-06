import { jobTypes, loadJobClass } from '../../../server/job/jobCreator'

describe('jobCreator', () => {
  beforeAll(() => {
    // jsdom (behind isomorphic-dompurify, used by MessageSendJob) is ESM-only and Jest can't load it
    jest.doMock('isomorphic-dompurify', () => ({ sanitize: (html: string) => html }))
  })

  afterAll(() => {
    jest.dontMock('isomorphic-dompurify')
  })

  test.each(jobTypes)('loads the class of the job type %s', async (jobType) => {
    const JobClass = await loadJobClass(jobType)

    expect((JobClass as unknown as { type: string }).type).toBe(jobType)
  })

  test('fails with an unknown job type', async () => {
    await expect(loadJobClass('UnknownJob')).rejects.toThrow('Unknown job type: UnknownJob')
  })
})
