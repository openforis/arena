import type { Readable } from 'node:stream'

import type { ArenaUuid } from '@openforis/arena-core'

import { NumberConversionUtils } from '@core/numberConversionUtils'
import * as SurveyFile from '@core/survey/surveyFile'
import { isUuid } from '@core/uuid'
import { db, DbClient } from '@server/db/db'
import * as Log from '@server/log/log'
import { fileContentStorageTypes, getFileContentStorageType } from '@server/modules/file/manager/fileManagerCommon'
import * as SurveyRepository from '@server/modules/survey/repository/surveyRepository'
import { StreamUtils } from '@server/utils/streamUtils'
import * as FileRepository from '../../record/repository/fileRepository'
import * as FileRepositoryFileSystem from '../../record/repository/fileRepositoryFileSystem'
import * as FileRepositoryS3Bucket from '../../record/repository/fileRepositoryS3Bucket'

export { fileContentStorageTypes, getFileContentStorageType } from '@server/modules/file/manager/fileManagerCommon'

const logger = Log.getLogger('SurveyFileManager')

export const defaultSurveyFilesTotalSpaceMB = 10 * 1024 // in MB (=10 GB)
export const maxSurveyFilesTotalSpaceMB = 100 * 1024 // in MB (=100 GB)

export const isFileContentStoredInDB = () => getFileContentStorageType() === fileContentStorageTypes.db

const checkCanAccessStoreFunctionByStorageType = {
  [fileContentStorageTypes.db]: () => true, // DB always accessible
  [fileContentStorageTypes.fileSystem]: FileRepositoryFileSystem.checkCanAccessStorageFolder,
  [fileContentStorageTypes.s3Bucket]: FileRepositoryS3Bucket.checkCanAccessS3Bucket,
}

type FileContentFetchParams = { surveyId: number; fileUuid: ArenaUuid; recordUuid?: ArenaUuid | null }

const contentAsStreamFetchFunctionByStorageType: Record<
  string,
  (params: FileContentFetchParams, client?: DbClient) => Readable | Promise<Readable>
> = {
  [fileContentStorageTypes.db]: FileRepository.fetchFileContentAsStream,
  [fileContentStorageTypes.fileSystem]: FileRepositoryFileSystem.getFileContentAsStream,
  [fileContentStorageTypes.s3Bucket]: FileRepositoryS3Bucket.getFileContentAsStream,
}

const contentStoreFunctionByStorageType = {
  [fileContentStorageTypes.fileSystem]: FileRepositoryFileSystem.writeFileContent,
  [fileContentStorageTypes.s3Bucket]: FileRepositoryS3Bucket.uploadFileContent,
}

const contentDeleteFunctionByStorageType = {
  [fileContentStorageTypes.fileSystem]: FileRepositoryFileSystem.deleteFiles,
  [fileContentStorageTypes.s3Bucket]: FileRepositoryS3Bucket.deleteFiles,
}

const allSurveyFilesDeleteFunctionByStorageType = {
  [fileContentStorageTypes.fileSystem]: FileRepositoryFileSystem.deleteAllSurveyFiles,
  [fileContentStorageTypes.s3Bucket]: FileRepositoryS3Bucket.deleteAllSurveyFiles,
}

export const fetchFileContentAsStream = (
  { surveyId, fileSummary }: { surveyId: number; fileSummary: SurveyFile.SurveyFile },
  client: DbClient = db
): Promise<Readable | null> => {
  const storageType = getFileContentStorageType()
  const fetchFn = contentAsStreamFetchFunctionByStorageType[storageType]
  if (!fetchFn) return Promise.resolve(null)
  const fileUuid = SurveyFile.getUuid(fileSummary)
  const recordUuid = SurveyFile.getRecordUuid(fileSummary)
  // the file system storage returns the stream synchronously
  return Promise.resolve(fetchFn({ surveyId, fileUuid, recordUuid }, client))
}

export const fetchFileContentAsBuffer = async (
  { surveyId, fileSummary }: { surveyId: number; fileSummary: SurveyFile.SurveyFile },
  client: DbClient = db
) => {
  const contentStream = await fetchFileContentAsStream({ surveyId, fileSummary }, client)
  return StreamUtils.readStreamToBuffer(contentStream)
}

export const fetchSurveyFilesTotalSpace = async ({ surveyId }: { surveyId: number }) => {
  const surveyTotalSpaceMB = await SurveyRepository.fetchFilesTotalSpace(surveyId)
  const totalSpaceMB = surveyTotalSpaceMB ?? defaultSurveyFilesTotalSpaceMB
  return NumberConversionUtils.dataStorageValueToBytes(NumberConversionUtils.dataStorageUnits.MB)(totalSpaceMB)
}

/**
 * Inserts a file, storing its content in the configured storage (DB, file system or S3).
 */
export const insertFile = async (surveyId: number, file: SurveyFile.SurveyFile, client: DbClient = db) => {
  const fileUuid = SurveyFile.getUuid(file)
  // the uuid can come from a request and becomes a file path or an S3 key
  if (!isUuid(String(fileUuid))) {
    throw new Error('Invalid file uuid')
  }
  const storageType = getFileContentStorageType()
  const contentStoreFunction = contentStoreFunctionByStorageType[storageType]
  if (!contentStoreFunction) {
    return await FileRepository.insertFile(surveyId, file, client)
  }
  const content = SurveyFile.getContent(file)
  const recordUuid = SurveyFile.getRecordUuid(file)
  // clear content in file object so it won't be stored into DB
  file.content = null
  // row first: a duplicate uuid fails before the content of an existing file is overwritten
  return await client.tx(async (tx) => {
    const fileSummary = await FileRepository.insertFile(surveyId, file, tx)
    await contentStoreFunction({ surveyId, fileUuid, content, recordUuid })
    return fileSummary
  })
}

export const checkCanAccessFilesStorage = async () => {
  const storageType = getFileContentStorageType()
  const checkStoreFunction = checkCanAccessStoreFunctionByStorageType[storageType]
  await checkStoreFunction?.()
}

export const moveFilesToNewStorageIfNecessary = async ({ surveyId }: { surveyId: number }, client: DbClient = db) => {
  const storageType = getFileContentStorageType()
  if (storageType === fileContentStorageTypes.db) {
    return false
  }

  const fileUuids = await FileRepository.fetchFileUuidsOfFilesWithContent({ surveyId }, client)
  if (fileUuids.length === 0) {
    return false
  }

  logger.debug(`Survey ${surveyId}: started moving ${fileUuids.length} files from DB to new storage (${storageType})`)

  await client.tx(async (tx) => {
    for (const fileUuid of fileUuids) {
      const file = await FileRepository.fetchFileAndContentByUuid(surveyId, fileUuid, tx) // NOSONAR

      const contentStoreFunction = contentStoreFunctionByStorageType[storageType]
      const content = SurveyFile.getContent(file)
      const recordUuid = SurveyFile.getRecordUuid(file)
      await contentStoreFunction({ surveyId, fileUuid, content, recordUuid }) // NOSONAR
    }
    logger.debug(`Files moved from DB; clearing 'content' column in DB 'file' table`)
    await FileRepository.clearAllSurveyFilesContent({ surveyId }, tx)
  })

  logger.debug(
    `Survey ${surveyId}: ${fileUuids.length} survey files moved successfully to new storage (${storageType})`
  )

  return true
}

export const deleteFileByUuid = async (
  { surveyId, fileUuid }: { surveyId: number; fileUuid: ArenaUuid },
  client: DbClient = db
) => {
  await FileRepository.deleteFileByUuid(surveyId, fileUuid, client)
  // do not delete content if not in DB: deletion out of transaction
}

export const deleteFilesContentByUuids = async ({
  surveyId,
  fileSummaries,
}: {
  surveyId: number
  fileSummaries: SurveyFile.SurveyFile[]
}) => {
  const storageType = getFileContentStorageType()
  const deleteFn = contentDeleteFunctionByStorageType[storageType]
  if (deleteFn) {
    const files = fileSummaries.map((s) => ({
      fileUuid: SurveyFile.getUuid(s),
      recordUuid: SurveyFile.getRecordUuid(s),
    }))
    await deleteFn({ surveyId, files })
  }
}

/**
 * Deletes the content of all the files of a survey from the file storage (file system or S3 bucket), registered in
 * the survey "file" table or not. When the content is stored in the DB, it is deleted with the survey schema.
 */
export const deleteAllSurveyFilesContent = async ({ surveyId }: { surveyId: number }): Promise<void> => {
  const deleteFn = allSurveyFilesDeleteFunctionByStorageType[getFileContentStorageType()]
  await deleteFn?.({ surveyId })
}

export const deleteFilesAndContent = async (
  { surveyId, fileSummaries }: { surveyId: number; fileSummaries: SurveyFile.SurveyFile[] },
  client: DbClient = db
) => {
  await deleteFilesContentByUuids({ surveyId, fileSummaries })
  const fileUuids = fileSummaries.map(SurveyFile.getUuid)
  await FileRepository.deleteFilesByUuids(surveyId, fileUuids, client)
}

/**
 * Deletes file rows and content by UUID.
 * @param {object} params - Delete parameters.
 * @param {Array<object>} [params.fallbackFileSummaries] - Summaries for content whose rows were rolled back.
 * @param {object} [client] - Optional database client.
 * @returns {Promise<void>} A promise resolved after deletion.
 */
export const deleteFilesAndContentByUuids = async (
  {
    surveyId,
    fileUuids,
    fallbackFileSummaries = [],
  }: { surveyId: number; fileUuids: ArenaUuid[]; fallbackFileSummaries?: SurveyFile.SurveyFile[] },
  client: DbClient = db
) => {
  if (fileUuids.length === 0) return

  const persistedFileSummaries = await FileRepository.fetchFileSummariesByUuids({ surveyId, fileUuids }, client)
  const fileSummaryByUuid = new Map(
    [...fallbackFileSummaries, ...persistedFileSummaries].map((fileSummary) => [
      SurveyFile.getUuid(fileSummary),
      fileSummary,
    ])
  )
  const fileSummaries = fileUuids.map((fileUuid) => fileSummaryByUuid.get(fileUuid)).filter(Boolean)

  await deleteFilesContentByUuids({ surveyId, fileSummaries })
  await FileRepository.deleteFilesByUuids(surveyId, fileUuids, client)
}

export const migrateFilesToNewPathFormat = async ({ surveyId }: { surveyId: number }, client: DbClient = db) => {
  const storageType = getFileContentStorageType()
  if (storageType === fileContentStorageTypes.db) {
    return false
  }

  const fileSummaries = await FileRepository.fetchFileSummariesBySurveyId(surveyId, client)
  if (fileSummaries.length === 0) {
    return false
  }

  let migratedCount = 0
  for (const fileSummary of fileSummaries) {
    const fileUuid = SurveyFile.getUuid(fileSummary)
    const recordUuid = SurveyFile.getRecordUuid(fileSummary)
    let migrated = false
    if (storageType === fileContentStorageTypes.fileSystem) {
      migrated = await FileRepositoryFileSystem.migrateFileToNewPath({ surveyId, fileUuid, recordUuid }) // NOSONAR
    } else if (storageType === fileContentStorageTypes.s3Bucket) {
      migrated = await FileRepositoryS3Bucket.migrateFileToNewKey({ surveyId, fileUuid, recordUuid }) // NOSONAR
    }
    if (migrated) {
      migratedCount++
    }
  }

  if (migratedCount > 0) {
    logger.debug(`Survey ${surveyId}: migrated ${migratedCount} files to new path format`)
  }
  return migratedCount > 0
}

export const deleteTemporaryFiles = async (surveyId: number, client: DbClient = db) => {
  const fileSummaries = await FileRepository.fetchFileSummariesBySurveyId(surveyId, client)
  const temporaryFileSummaries = fileSummaries.filter(SurveyFile.isTemporary)
  if (temporaryFileSummaries.length > 0) {
    logger.debug(`Deleting ${temporaryFileSummaries.length} temporary files of survey ${surveyId}`)
    await deleteFilesAndContent({ surveyId, fileSummaries: temporaryFileSummaries }, client)
  }
}

export const {
  // READ
  fetchFileSummariesBySurveyId,
  fetchFileSummariesByType,
  fetchFileSummaryByUuid,
  fetchFileUuidsBySurveyId,
  fetchExistingNonDeletedFileUuids,
  fetchCountAndTotalFilesSize,
  // UPDATE
  updateFileProps,
  clearFileTemporaryFlag,
  cleanupSurveyFilesProps,
} = FileRepository
