import type { DbClient } from '@server/db/db'
import Job from '../../../server/job/job'
import { startJobEnsuringEndNotification } from '../../../server/job/jobRunner'
import { jobStatus } from '../../../server/job/jobUtils'
import {
  deleteJobInputFile,
  getJobInputFilePath,
  storeJobInputFile,
} from '../../../server/modules/file/manager/tempFileManager'
import * as FileUtils from '../../../server/utils/file/fileUtils'

// runs the callback with a fake transaction: no db needed
const fakeClient = { tx: (callback) => callback({}) } as unknown as DbClient

class InputFileJob extends Job {
  fileContent: string | null = null

  constructor(params) {
    super('InputFileJob', params)
  }

  start() {
    return super.start(fakeClient)
  }

  async execute() {
    this.fileContent = await FileUtils.readFile(this.context.filePath)
  }
}

const writeUploadedFile = async (content: string): Promise<string> => {
  const filePath = FileUtils.newTempFilePath()
  await FileUtils.writeFile(filePath, content)
  return filePath
}

describe('Job input files', () => {
  beforeAll(async () => {
    await FileUtils.mkdir(FileUtils.tempFilePath(''))
  })

  test('an uploaded file is stored with an id, found by it and deleted', async () => {
    const uploadedFilePath = await writeUploadedFile('content')
    const inputFileId = await storeJobInputFile({ filePath: uploadedFilePath })
    expect(FileUtils.exists(uploadedFilePath)).toBe(false)

    const filePath = await getJobInputFilePath({ inputFileId })
    expect(await FileUtils.readFile(filePath)).toBe('content')

    await deleteJobInputFile({ inputFileId })
    expect(FileUtils.exists(filePath)).toBe(false)
    await expect(getJobInputFilePath({ inputFileId })).rejects.toThrow()
  })

  test('the input file id must be a uuid', async () => {
    await expect(getJobInputFilePath({ inputFileId: '../secret' })).rejects.toThrow()
  })

  test('a job reads its input file by id, and the runner deletes it when the job ends', async () => {
    const inputFileId = await storeJobInputFile({ filePath: await writeUploadedFile('job input') })
    const job = new InputFileJob({ inputFileId })
    await startJobEnsuringEndNotification({ job, isEndNotified: () => true, notifyJob: () => null })

    expect(job.status).toBe(jobStatus.succeeded)
    expect(job.fileContent).toBe('job input')
    await expect(getJobInputFilePath({ inputFileId })).rejects.toThrow()
  })

  test('a job fails when its input file cannot be found', async () => {
    const inputFileId = '0f8fad5b-d9cb-469f-a165-70867728950e'
    const job = new InputFileJob({ inputFileId })
    await startJobEnsuringEndNotification({ job, isEndNotified: () => true, notifyJob: () => null })

    expect(job.status).toBe(jobStatus.failed)
  })
})
