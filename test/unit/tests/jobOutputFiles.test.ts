import type { DbClient } from '@server/db/db'
import Job from '../../../server/job/job'
import { jobStatus } from '../../../server/job/jobUtils'
import {
  checkJobOutputFileNameIsValid,
  deleteJobOutputFile,
  getJobOutputFilePath,
} from '../../../server/modules/file/manager/tempFileManager'
import * as FileUtils from '../../../server/utils/file/fileUtils'

// runs the callback with a fake transaction: no db needed
const fakeClient = { tx: (callback) => callback({}) } as unknown as DbClient

class OutputFileJob extends Job {
  outputFileName: string

  constructor(outputFileName: string) {
    super('OutputFileJob')
    this.outputFileName = outputFileName
  }

  async execute() {
    this.registerOutputFile(this.outputFileName)
  }
}

const uuidFileName = '0f8fad5b-d9cb-469f-a165-70867728950e.zip'

describe('Job output files', () => {
  beforeAll(async () => {
    await FileUtils.mkdir(FileUtils.tempFilePath(''))
  })

  test('file names must be plain names, with a uuid base name unless they come from a download token', () => {
    expect(() => checkJobOutputFileNameIsValid(uuidFileName)).not.toThrow()
    expect(() => checkJobOutputFileNameIsValid('export_1_1700000000000.zip')).toThrow()
    expect(() => checkJobOutputFileNameIsValid('export_1_1700000000000.zip', { fromDownloadToken: true })).not.toThrow()
    for (const fileName of ['../secret', '/etc/passwd', '.hidden', 'a/b.zip', '', 'a..b']) {
      expect(() => checkJobOutputFileNameIsValid(fileName, { fromDownloadToken: true })).toThrow()
    }
  })

  test('getJobOutputFilePath returns the local file, and fails when it does not exist', async () => {
    const filePath = FileUtils.tempFilePath(uuidFileName)
    await FileUtils.writeFile(filePath, 'content')

    await expect(getJobOutputFilePath({ fileName: uuidFileName })).resolves.toBe(filePath)

    await deleteJobOutputFile({ fileName: uuidFileName })
    expect(FileUtils.exists(filePath)).toBe(false)
    await expect(getJobOutputFilePath({ fileName: uuidFileName })).rejects.toThrow()
  })

  test('a root job succeeds after storing its output files', async () => {
    const job = new OutputFileJob(uuidFileName)
    job.storesOutputFiles = true
    await job.start(fakeClient)
    expect(job.status).toBe(jobStatus.succeeded)
  })

  test('a root job fails when its output files cannot be stored', async () => {
    const job = new OutputFileJob('../invalid')
    job.storesOutputFiles = true
    await job.start(fakeClient)
    expect(job.status).toBe(jobStatus.failed)
    expect(job.errors).not.toEqual({})
  })

  test('a job not marked as root does not store its output files', async () => {
    const job = new OutputFileJob('../invalid')
    await job.start(fakeClient)
    expect(job.status).toBe(jobStatus.succeeded)
  })
})
