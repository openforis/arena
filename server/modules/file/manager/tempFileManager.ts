import SystemError from '@core/systemError'
import { isUuid, uuidv4 } from '@core/uuid'
import * as FileUtils from '@server/utils/file/fileUtils'
import * as TempFileRepositoryFileSystem from '../repository/tempFileRepositoryFileSystem'
import * as TempFileRepositoryS3Bucket from '../repository/tempFileRepositoryS3Bucket'

import { fileContentStorageTypes, getFileContentStorageType } from './fileManagerCommon'

export { fileContentStorageTypes, getFileContentStorageType } from './fileManagerCommon'

export const contentDeleteFunctionByStorageType = {
  [fileContentStorageTypes.fileSystem]: TempFileRepositoryFileSystem.deleteFile,
  [fileContentStorageTypes.s3Bucket]: TempFileRepositoryS3Bucket.deleteFile,
}

export const chunkWriteFunctionByStorageType = {
  [fileContentStorageTypes.fileSystem]: TempFileRepositoryFileSystem.writeChunkToTempFile,
  [fileContentStorageTypes.s3Bucket]: TempFileRepositoryS3Bucket.writeChunkToTempFile,
}

export const chunkMergeFunctionByStorageType = {
  [fileContentStorageTypes.fileSystem]: TempFileRepositoryFileSystem.mergeTempChunks,
  [fileContentStorageTypes.s3Bucket]: TempFileRepositoryS3Bucket.mergeTempChunks,
}

// `storageType` defaults to the real, current storage type on every call it's omitted - this
// param exists purely as a test seam (this repo's webpack-bundled unit tests can't jest.mock()
// local modules, so tests call this directly with an explicit storageType instead). Production
// code should never pass it explicitly.
export const getStorageFunctionOrThrow = <F>({
  functionByStorageType,
  operation,
  defaultFn = null,
  storageType = getFileContentStorageType(),
}: {
  functionByStorageType: Record<string, F>
  operation: string
  defaultFn?: F | null
  storageType?: string
}): F => {
  const tempFileStorageType =
    storageType === fileContentStorageTypes.db ? fileContentStorageTypes.fileSystem : storageType
  const fn = functionByStorageType[tempFileStorageType] ?? defaultFn
  if (!fn) {
    throw new Error(`Operation '${operation}' not implemented for storage type '${tempFileStorageType}'`)
  }
  return fn
}

export const deleteTempFile = async (fileNameOrPath: string) => {
  const deleteFn = getStorageFunctionOrThrow({
    functionByStorageType: contentDeleteFunctionByStorageType,
    operation: 'deleteTempFile',
  })
  await deleteFn({ fileNameOrPath })
}

/**
 * Throws an error if the file id is not a uuid: it is used to build temp file names.
 * @param {string} fileId - The file id to check.
 */
const checkFileIdIsValid = (fileId: string) => {
  if (typeof fileId !== 'string' || !isUuid(fileId)) {
    throw new Error(`Invalid file id: ${fileId}`)
  }
}

export const writeChunkToTempFile = async ({
  fileId,
  chunk,
  filePath = null,
  fileContent = null,
}: {
  fileId: string
  chunk: number
  filePath?: string
  fileContent?: Buffer | string
}) => {
  checkFileIdIsValid(fileId)
  const writeChunkFunction = getStorageFunctionOrThrow({
    functionByStorageType: chunkWriteFunctionByStorageType,
    operation: 'writeChunkToTempFile',
  })
  await writeChunkFunction({ filePath, fileContent, fileId, chunk })
}

export const mergeTempChunks = async ({
  fileId,
  totalChunks,
  onChunkMerged = null,
}: {
  fileId: string
  totalChunks: number
  onChunkMerged?: ((progress: { chunk: number; totalChunks: number }) => Promise<void> | void) | null
}) => {
  checkFileIdIsValid(fileId)
  const mergeChunksFunction = getStorageFunctionOrThrow({
    functionByStorageType: chunkMergeFunctionByStorageType,
    operation: 'mergeTempChunks',
  })
  // async: an invalid file id must reject, not throw
  return await mergeChunksFunction({ fileId, totalChunks, onChunkMerged })
}

export const keepFileFunctionByStorageType = {
  [fileContentStorageTypes.fileSystem]: TempFileRepositoryFileSystem.keepFileForLaterUse,
  [fileContentStorageTypes.s3Bucket]: TempFileRepositoryS3Bucket.keepFileForLaterUse,
}

export const getKeptFilePathFunctionByStorageType = {
  [fileContentStorageTypes.fileSystem]: TempFileRepositoryFileSystem.getKeptFilePath,
  [fileContentStorageTypes.s3Bucket]: TempFileRepositoryS3Bucket.getKeptFilePath,
}

/**
 * Moves a previously merged temp file to storage that can be found again later using only its fileId,
 * so it can be reused by a later request instead of being uploaded again (e.g. confirming an import
 * after previewing it). Uses the configured storage type, so the later request can land on any dyno.
 * @param {!object} params - The params.
 * @param {!string} params.fileId - The uuid the file was originally uploaded with.
 * @param {!string} params.filePath - The current local path of the merged temp file.
 * @returns {Promise<void>} - Resolved once the file has been moved.
 */
export const keepFileForLaterUse = async ({ fileId, filePath }: { fileId: string; filePath: string }) => {
  checkFileIdIsValid(fileId)
  const keepFn = getStorageFunctionOrThrow({
    functionByStorageType: keepFileFunctionByStorageType,
    operation: 'keepFileForLaterUse',
  })
  await keepFn({ fileId, filePath })
}

/**
 * Resolves the local path of a file previously kept with keepFileForLaterUse, downloading it from
 * external storage into a fresh local temp file first if it isn't already on local disk.
 * Throws if the fileId is invalid or the file cannot be found anymore (e.g. it expired and got cleaned up).
 * @param {!object} params - The params.
 * @param {!string} params.fileId - The uuid the file was originally uploaded with.
 * @returns {Promise<string>} - The local path of the kept file.
 */
export const getKeptFilePath = async ({ fileId }: { fileId: string }) => {
  checkFileIdIsValid(fileId)
  const getFn = getStorageFunctionOrThrow({
    functionByStorageType: getKeptFilePathFunctionByStorageType,
    operation: 'getKeptFilePath',
  })
  const filePath = await getFn({ fileId })
  if (!filePath) {
    throw new SystemError('dataImport.pendingImportFileNotFoundOrExpired', { fileId })
  }
  return filePath
}

export const deletePendingImportFunctionByStorageType = {
  [fileContentStorageTypes.fileSystem]: TempFileRepositoryFileSystem.deletePendingImportFileIfAny,
  [fileContentStorageTypes.s3Bucket]: TempFileRepositoryS3Bucket.deletePendingImportFileIfAny,
}

/**
 * Deletes a file previously kept with keepFileForLaterUse, e.g. when the user cancels an import preview
 * without confirming the import. Does nothing if the file was already consumed, expired and cleaned up,
 * or never kept in the first place.
 * @param {!object} params - The params.
 * @param {!string} params.fileId - The uuid the file was originally uploaded with.
 * @returns {Promise<void>} - A promise resolved when the file has been deleted (or found to not exist).
 */
export const deletePendingImportFileIfAny = async ({ fileId }: { fileId: string }) => {
  checkFileIdIsValid(fileId)
  const deleteFn = getStorageFunctionOrThrow({
    functionByStorageType: deletePendingImportFunctionByStorageType,
    operation: 'deletePendingImportFileIfAny',
  })
  await deleteFn({ fileId })
}

// a plain file name (no path), with optional extensions
const jobOutputFileNameRegex = /^[\w-]+(\.[\w-]+)*$/

/**
 * Throws an error if the name is not a plain file name in the temp folder.
 * Download routes receive it from the client: unless it comes from a (server signed) download token,
 * its base name must be a uuid too.
 */
export const checkJobOutputFileNameIsValid = (fileName: string, { fromDownloadToken = false } = {}): void => {
  const valid =
    typeof fileName === 'string' &&
    fileName.length <= 255 &&
    jobOutputFileNameRegex.test(fileName) &&
    (fromDownloadToken || isUuid(fileName.split('.')[0]))
  if (!valid) {
    throw new Error(`Invalid job output file name: ${fileName}`)
  }
}

const storeJobOutputFunctionByStorageType = {
  // already in the local temp folder
  [fileContentStorageTypes.fileSystem]: () => Promise.resolve(),
  [fileContentStorageTypes.s3Bucket]: TempFileRepositoryS3Bucket.storeJobOutputFile,
}

const fetchJobOutputFunctionByStorageType = {
  [fileContentStorageTypes.fileSystem]: () => Promise.resolve(null),
  [fileContentStorageTypes.s3Bucket]: TempFileRepositoryS3Bucket.fetchJobOutputFile,
}

const deleteJobOutputFunctionByStorageType = {
  // only the local file
  [fileContentStorageTypes.fileSystem]: () => Promise.resolve(),
  [fileContentStorageTypes.s3Bucket]: TempFileRepositoryS3Bucket.deleteJobOutputFile,
}

/**
 * Stores a file generated by a job (in the local temp folder) in the shared temp storage,
 * so it can be downloaded from any server instance.
 */
export const storeJobOutputFile = async ({ fileName }: { fileName: string }): Promise<void> => {
  checkJobOutputFileNameIsValid(fileName, { fromDownloadToken: true })
  const storeFn = getStorageFunctionOrThrow({
    functionByStorageType: storeJobOutputFunctionByStorageType,
    operation: 'storeJobOutputFile',
  })
  await storeFn({ fileName })
}

/**
 * Returns the local path of a file generated by a job, fetching it from the shared temp storage
 * when it is not on this instance; throws if it cannot be found (e.g. expired).
 */
export const getJobOutputFilePath = async ({
  fileName,
  fromDownloadToken = false,
}: {
  fileName: string
  fromDownloadToken?: boolean
}): Promise<string> => {
  checkJobOutputFileNameIsValid(fileName, { fromDownloadToken })
  const localFilePath = FileUtils.tempFilePath(fileName)
  if (FileUtils.exists(localFilePath)) {
    return localFilePath
  }
  const fetchFn = getStorageFunctionOrThrow({
    functionByStorageType: fetchJobOutputFunctionByStorageType,
    operation: 'getJobOutputFilePath',
  })
  const filePath = await fetchFn({ fileName })
  if (!filePath) {
    throw new SystemError('jobOutputFileNotFoundOrExpired', { fileName })
  }
  return filePath
}

/**
 * Deletes a file generated by a job, locally and from the shared temp storage.
 */
export const deleteJobOutputFile = async ({
  fileName,
  fromDownloadToken = false,
}: {
  fileName: string
  fromDownloadToken?: boolean
}): Promise<void> => {
  checkJobOutputFileNameIsValid(fileName, { fromDownloadToken })
  const localFilePath = FileUtils.tempFilePath(fileName)
  if (FileUtils.exists(localFilePath)) {
    await FileUtils.deleteFileAsync(localFilePath)
  }
  const deleteFn = getStorageFunctionOrThrow({
    functionByStorageType: deleteJobOutputFunctionByStorageType,
    operation: 'deleteJobOutputFile',
  })
  await deleteFn({ fileName })
}

// job input files: local name in the temp folder (and name in the shared temp storage)
const getJobInputFileName = (inputFileId: string) => `${inputFileId}.jobInput`

const moveFile = async (src: string, dest: string) => {
  try {
    await FileUtils.renameFile(src, dest)
  } catch (error) {
    // the upload temp folder can be on another device
    if (error?.code !== 'EXDEV') throw error
    await FileUtils.copyFile(src, dest)
    await FileUtils.deleteFileAsync(src)
  }
}

const storeJobInputFunctionByStorageType = {
  // already in the local temp folder
  [fileContentStorageTypes.fileSystem]: () => Promise.resolve(),
  [fileContentStorageTypes.s3Bucket]: TempFileRepositoryS3Bucket.storeJobInputFile,
}

const fetchJobInputFunctionByStorageType = {
  [fileContentStorageTypes.fileSystem]: () => Promise.resolve(null),
  [fileContentStorageTypes.s3Bucket]: TempFileRepositoryS3Bucket.fetchJobInputFile,
}

const deleteJobInputFunctionByStorageType = {
  // only the local file
  [fileContentStorageTypes.fileSystem]: () => Promise.resolve(),
  [fileContentStorageTypes.s3Bucket]: TempFileRepositoryS3Bucket.deleteJobInputFile,
}

/**
 * Moves an uploaded file into the shared temp storage, so a job can use it on any server instance.
 * @returns {Promise<string>} - The id to pass to the job as `inputFileId`.
 */
export const storeJobInputFile = async ({ filePath }: { filePath: string }): Promise<string> => {
  const inputFileId = uuidv4()
  const fileName = getJobInputFileName(inputFileId)
  await moveFile(filePath, FileUtils.tempFilePath(fileName))
  const storeFn = getStorageFunctionOrThrow({
    functionByStorageType: storeJobInputFunctionByStorageType,
    operation: 'storeJobInputFile',
  })
  await storeFn({ fileName })
  return inputFileId
}

/**
 * Returns the local path of a file stored with storeJobInputFile, fetching it from the shared temp storage
 * when it is not on this instance; throws if it cannot be found (e.g. expired).
 */
export const getJobInputFilePath = async ({ inputFileId }: { inputFileId: string }): Promise<string> => {
  checkFileIdIsValid(inputFileId)
  const fileName = getJobInputFileName(inputFileId)
  const localFilePath = FileUtils.tempFilePath(fileName)
  if (FileUtils.exists(localFilePath)) {
    return localFilePath
  }
  const fetchFn = getStorageFunctionOrThrow({
    functionByStorageType: fetchJobInputFunctionByStorageType,
    operation: 'getJobInputFilePath',
  })
  const filePath = await fetchFn({ fileName })
  if (!filePath) {
    throw new SystemError('dataImport.pendingImportFileNotFoundOrExpired', { fileId: inputFileId })
  }
  return filePath
}

/**
 * Deletes a file stored with storeJobInputFile, locally and from the shared temp storage.
 */
export const deleteJobInputFile = async ({ inputFileId }: { inputFileId: string }): Promise<void> => {
  checkFileIdIsValid(inputFileId)
  const localFilePath = FileUtils.tempFilePath(getJobInputFileName(inputFileId))
  if (FileUtils.exists(localFilePath)) {
    await FileUtils.deleteFileAsync(localFilePath)
  }
  const deleteFn = getStorageFunctionOrThrow({
    functionByStorageType: deleteJobInputFunctionByStorageType,
    operation: 'deleteJobInputFile',
  })
  await deleteFn({ fileName: getJobInputFileName(inputFileId) })
}
