import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

import type { ArenaUuid } from '@openforis/arena-core'

import * as ProcessUtils from '@core/processUtils'
import * as SurveyFile from '@core/survey/surveyFile'
import type { DbClient } from '@server/db/db'
import * as SurveyFileManager from '@server/modules/survey/manager/surveyFileManager'

describe('SurveyFileManager.insertFile with file system storage', () => {
  const { ENV } = ProcessUtils
  const fileStoragePathOriginal = ENV.fileStoragePath
  let storagePath: string

  beforeEach(() => {
    storagePath = fs.mkdtempSync(path.join(os.tmpdir(), 'arena-files-'))
    ENV.fileStoragePath = path.join(storagePath, 'storage')
  })

  afterEach(() => {
    ENV.fileStoragePath = fileStoragePathOriginal
    fs.rmSync(storagePath, { recursive: true, force: true })
  })

  const newFile = (uuid: ArenaUuid) =>
    SurveyFile.createFile({ uuid, name: 'photo.jpg', size: 4, content: Buffer.from('data'), recordUuid: 'r' })

  const newClient = (one: jest.Mock) => {
    const client = { one, tx: (fn: (tx: unknown) => unknown) => fn(client) }
    return client as unknown as DbClient
  }

  test('refuses a file uuid that is not a uuid, writing nothing', async () => {
    const one = jest.fn()
    const fileUuid = '../../../escaped.txt'

    await expect(SurveyFileManager.insertFile(1, newFile(fileUuid), newClient(one))).rejects.toThrow()

    expect(one).not.toHaveBeenCalled()
    expect(fs.existsSync(path.join(storagePath, 'escaped.txt'))).toBe(false)
  })

  test('does not overwrite the content of an existing file when the row insert fails', async () => {
    const fileUuid = '3f2504e0-4f89-41d3-9a0c-0305e82c3301'
    const existingFilePath = path.join(ENV.fileStoragePath, '1', 'record_files', fileUuid)
    fs.mkdirSync(path.dirname(existingFilePath), { recursive: true })
    fs.writeFileSync(existingFilePath, 'original')
    const one = jest.fn().mockRejectedValue(new Error('duplicate key value violates unique constraint'))

    await expect(SurveyFileManager.insertFile(1, newFile(fileUuid), newClient(one))).rejects.toThrow()

    expect(fs.readFileSync(existingFilePath, 'utf8')).toBe('original')
  })

  test('stores the content after inserting the row', async () => {
    const fileUuid = '3f2504e0-4f89-41d3-9a0c-0305e82c3302'
    const one = jest.fn().mockResolvedValue({ uuid: fileUuid })

    await SurveyFileManager.insertFile(1, newFile(fileUuid), newClient(one))

    expect(fs.readFileSync(path.join(ENV.fileStoragePath, '1', 'record_files', fileUuid), 'utf8')).toBe('data')
    // the content is not stored in the DB
    expect(one.mock.calls[0][1][2]).toBeNull()
  })
})
