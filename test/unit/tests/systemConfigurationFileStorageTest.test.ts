import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

import {
  createFileSystemTestFileRepository,
  getTestFileRepository,
} from '@server/modules/systemConfiguration/repository/testFileRepository'
import { testFileStorage } from '@server/modules/systemConfiguration/service/fileStorageTestService'

const user: any = { uuid: 'user-1' }

// in-memory storage
const createRepository = (overrides: any = {}): any => {
  const files = new Map<string, string>()
  return {
    files,
    write: async ({ fileName, content }: any) => files.set(fileName, content),
    read: async ({ fileName }: any) => files.get(fileName),
    delete: async ({ fileName }: any) => files.delete(fileName),
    ...overrides,
  }
}

const fail = (name: string, message: string) => async () => {
  throw Object.assign(new Error(message), { name })
}

const run = (repository: any) => testFileStorage({ user }, { repository, timeoutMs: 50 })

describe('System configuration: file storage test', () => {
  test('writes, reads and deletes the file', async () => {
    const repository = createRepository()
    expect(await run(repository)).toEqual({ ok: true })
    expect(repository.files.size).toBe(0)
  })

  test('reports the step that failed', async () => {
    const write = fail('NoSuchBucket', 'The specified bucket does not exist')
    expect(await run(createRepository({ write }))).toEqual({
      ok: false,
      step: 'write',
      error: 'NoSuchBucket: The specified bucket does not exist',
    })
    const remove = fail('Error', "EACCES: permission denied, unlink '/files/a'")
    expect(await run(createRepository({ delete: remove }))).toEqual({
      ok: false,
      step: 'delete',
      error: "EACCES: permission denied, unlink '/files/a'",
    })
  })

  test('deletes the file when it cannot be read', async () => {
    const repository = createRepository({ read: fail('AccessDenied', 'Access Denied') })
    expect(await run(repository)).toMatchObject({ ok: false, step: 'read', error: 'AccessDenied: Access Denied' })
    expect(repository.files.size).toBe(0)
  })

  test('fails when the content read is different', async () => {
    const result = await run(createRepository({ read: async () => 'other' }))
    expect(result).toMatchObject({ ok: false, step: 'read', error: expect.stringContaining('different') })
  })

  test('does not wait forever for the storage', async () => {
    const result = await run(createRepository({ write: () => new Promise(() => {}) }))
    expect(result).toMatchObject({ ok: false, step: 'write', error: expect.stringContaining('no answer') })
  })

  test('is not available when the files are in the database', async () => {
    expect(getTestFileRepository('db')).toBeNull()
    await expect(run(null)).rejects.toMatchObject({ key: 'appErrors:fileStorageTestNotAvailable', statusCode: 409 })
  })

  test('folder of the server: no file left, error when the folder is missing', async () => {
    const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'arena-storage-'))
    try {
      expect(await run(createFileSystemTestFileRepository(folder))).toEqual({ ok: true })
      expect(fs.readdirSync(folder)).toEqual([])
      const missing = createFileSystemTestFileRepository(path.join(folder, 'missing'))
      expect(await run(missing)).toMatchObject({ ok: false, step: 'write', error: expect.stringContaining('ENOENT') })
    } finally {
      fs.rmSync(folder, { recursive: true })
    }
  })
})
