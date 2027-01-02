import type { ArenaUser } from '@openforis/arena-core'

import type {
  FileStorageTestStep,
  SystemFileStorageTestResult,
} from '@common/systemConfiguration/systemConfigurationTypes'
import SystemError, { StatusCodes } from '@core/systemError'
import * as User from '@core/user/user'
import { uuidv4 } from '@core/uuid'
import * as Log from '@server/log/log'
import { getFileContentStorageType } from '@server/modules/file/manager/fileManagerCommon'
import { getTestFileRepository, type TestFileRepository } from '../repository/testFileRepository'

import { withTimeout } from './withTimeout'

const logger = Log.getLogger('FileStorageTestService')

// the 3 steps together must last less than the timeout of a proxy in front of the server (usually 30 seconds or more)
const stepTimeoutMs = 8000

type FileStorageTestDeps = { repository: TestFileRepository | null; timeoutMs: number }

const getDefaultDeps = (): FileStorageTestDeps => ({
  repository: getTestFileRepository(getFileContentStorageType()),
  timeoutMs: stepTimeoutMs,
})

// S3 errors often have the reason only in the name (e.g. NoSuchBucket)
const getErrorText = (error: unknown): string => {
  const { name, message } = (error ?? {}) as Partial<Error>
  const parts = [name === 'Error' || message?.includes(name ?? '') ? null : name, message]
  return parts.filter(Boolean).join(': ') || 'unknown error'
}

/**
 * Writes, reads and deletes a small file in the file storage; the error of a step is returned, to be shown to the
 * system admin.
 */
export const testFileStorage = async (
  { user }: { user: ArenaUser },
  { repository, timeoutMs }: FileStorageTestDeps = getDefaultDeps()
): Promise<SystemFileStorageTestResult> => {
  if (!repository) {
    throw new SystemError('appErrors:fileStorageTestNotAvailable', undefined, StatusCodes.CONFLICT)
  }
  logger.info(`file storage test requested by user ${User.getUuid(user)}`)

  const fileName = `arena_storage_test_${uuidv4()}.txt`
  const content = `Arena file storage test ${fileName}`
  const runStep = <T>(promise: Promise<T>) =>
    withTimeout(promise, timeoutMs, `no answer from the file storage in ${timeoutMs / 1000} seconds`)

  let step: FileStorageTestStep = 'write'
  try {
    await runStep(repository.write({ fileName, content }))
    step = 'read'
    const contentRead = await runStep(repository.read({ fileName }))
    if (contentRead !== content) throw new Error('the content read is different from the one written')
    step = 'delete'
    await runStep(repository.delete({ fileName }))
    return { ok: true }
  } catch (error) {
    const errorText = getErrorText(error)
    logger.error(`file storage test failed (${step}): ${errorText}`)
    if (step !== 'delete') {
      // the file could have been written: not awaited, the result is already known
      repository.delete({ fileName }).catch(() => null)
    }
    return { ok: false, step, error: errorText }
  }
}
