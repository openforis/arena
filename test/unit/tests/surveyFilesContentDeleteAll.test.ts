import { S3Client } from '@aws-sdk/client-s3'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

import * as ProcessUtils from '@core/processUtils'
import * as SurveyFileManager from '@server/modules/survey/manager/surveyFileManager'

describe('SurveyFileManager.deleteAllSurveyFilesContent', () => {
  const { ENV } = ProcessUtils
  const envOriginal = { ...ENV }

  afterEach(() => {
    ENV.fileStoragePath = envOriginal.fileStoragePath
    ENV.fileStorageAwsS3BucketName = envOriginal.fileStorageAwsS3BucketName
  })

  test('file system: deletes the survey folder only', async () => {
    const storagePath = fs.mkdtempSync(path.join(os.tmpdir(), 'arena-files-'))
    ENV.fileStoragePath = storagePath
    ENV.fileStorageAwsS3BucketName = undefined
    const writeFile = (filePath: string) => {
      fs.mkdirSync(path.dirname(filePath), { recursive: true })
      fs.writeFileSync(filePath, 'content')
    }
    writeFile(path.join(storagePath, '12', 'record_files', 'file-1'))
    writeFile(path.join(storagePath, '12', 'legacy-file'))
    writeFile(path.join(storagePath, '123', 'survey_files', 'file-2'))

    try {
      await SurveyFileManager.deleteAllSurveyFilesContent({ surveyId: 12 })

      expect(fs.existsSync(path.join(storagePath, '12'))).toBe(false)
      expect(fs.existsSync(path.join(storagePath, '123', 'survey_files', 'file-2'))).toBe(true)
    } finally {
      fs.rmSync(storagePath, { recursive: true, force: true })
    }
  })

  test('S3 bucket: deletes the objects with the survey prefixes (legacy keys included)', async () => {
    ENV.fileStoragePath = undefined
    ENV.fileStorageAwsS3BucketName = 'test-bucket'
    const objectKeysByPrefix = {
      'surveys/12/': ['surveys/12/record_files/file-1', 'surveys/12/survey_files/file-2'],
      '12_': ['12_file-3'],
    }
    const sendSpy = jest.spyOn(S3Client.prototype, 'send').mockImplementation((async (command) => {
      if (command.constructor.name === 'ListObjectsV2Command') {
        const keys = objectKeysByPrefix[command.input.Prefix] ?? []
        return { Contents: keys.map((Key) => ({ Key })), IsTruncated: false }
      }
      return {}
    }) as never)

    try {
      await SurveyFileManager.deleteAllSurveyFilesContent({ surveyId: 12 })

      const deletedKeys = sendSpy.mock.calls
        .map(([command]) => command)
        .filter((command) => command.constructor.name === 'DeleteObjectCommand')
        .map((command) => (command.input as { Key: string }).Key)
      expect(deletedKeys).toEqual(['surveys/12/record_files/file-1', 'surveys/12/survey_files/file-2', '12_file-3'])
    } finally {
      sendSpy.mockRestore()
    }
  })

  test('DB storage: nothing to delete (content deleted with the survey schema)', async () => {
    ENV.fileStoragePath = undefined
    ENV.fileStorageAwsS3BucketName = undefined

    await expect(SurveyFileManager.deleteAllSurveyFilesContent({ surveyId: 12 })).resolves.toBeUndefined()
  })
})
