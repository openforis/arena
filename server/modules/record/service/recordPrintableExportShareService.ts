import { randomBytes } from 'node:crypto'

import type { ArenaUuid } from '@openforis/arena-core'

import * as SurveyFile from '@core/survey/surveyFile'
import SystemError from '@core/systemError'
import { db } from '@server/db/db'
import * as Log from '@server/log/log'
import * as SurveyFileService from '@server/modules/survey/service/surveyFileService'
import type {
  DeletedShareFileRow,
  RecordPrintableExportShareRow,
} from '../repository/recordPrintableExportShareRepository'
import * as ShareRepository from '../repository/recordPrintableExportShareRepository'

const Logger = Log.getLogger('RecordPrintableExportShareService')

const CONTENT_TYPE_PDF = 'application/pdf'
const ONE_YEAR_MS = 365 * 24 * 60 * 60 * 1000
const POSTGRES_UNIQUE_VIOLATION = '23505'

type DbClient = typeof db

type SurveyFileSummary = SurveyFile.SurveyFile

type SurveyFileServiceLike = {
  deleteFilesAndContentByUuids: (
    params: {
      surveyId: number
      fileUuids: ArenaUuid[]
      fallbackFileSummaries?: SurveyFileSummary[]
    },
    client?: DbClient
  ) => Promise<unknown>
  fetchFileContentAsBuffer: (params: { surveyId: number; fileSummary: SurveyFileSummary }) => Promise<Buffer | null>
  fetchFileSummaryByUuid: (
    surveyId: number,
    fileUuid: ArenaUuid,
    client?: DbClient
  ) => Promise<SurveyFileSummary | null>
  fetchFilesStatistics?: (params: { surveyId: number }) => Promise<{ availableSpace: number }>
  insertFile: (surveyId: number, file: SurveyFileSummary, client?: DbClient) => Promise<SurveyFileSummary>
}

type ShareRepositoryLike = {
  deleteByRecordUuid: (
    params: { surveyId: number; recordUuid: ArenaUuid },
    client?: DbClient
  ) => Promise<DeletedShareFileRow[]>
  deleteByRecordUuids: (
    params: { surveyId: number; recordUuids: ArenaUuid[] },
    client?: DbClient
  ) => Promise<DeletedShareFileRow[]>
  fetchByAccessToken: (
    params: { accessToken: string },
    client?: DbClient
  ) => Promise<RecordPrintableExportShareRow | null>
  fetchBySurveyRecordEntityNode: (
    params: { surveyId: number; recordUuid: ArenaUuid; entityNodeUuid: ArenaUuid },
    client?: DbClient
  ) => Promise<RecordPrintableExportShareRow | null>
  fetchBySurveyRecordEntityNodeForUpdate: (
    params: { surveyId: number; recordUuid: ArenaUuid; entityNodeUuid: ArenaUuid },
    client?: DbClient
  ) => Promise<RecordPrintableExportShareRow | null>
  incrementDownloadCount: (params: { uuid: ArenaUuid }, client?: DbClient) => Promise<unknown>
  insert: (
    row: {
      surveyId: number
      recordUuid: ArenaUuid
      entityDefUuid: ArenaUuid
      entityNodeUuid: ArenaUuid
      accessToken: string
      fileUuid: ArenaUuid
      contentType: string
      expiresAt: Date
    },
    client?: DbClient
  ) => Promise<RecordPrintableExportShareRow>
  updateOnReexport: (
    params: { uuid: ArenaUuid; fileUuid: ArenaUuid; expiresAt: Date; dateModified: Date },
    client?: DbClient
  ) => Promise<RecordPrintableExportShareRow>
}

type DatabaseLike = {
  tx: <T>(callback: (tx: DbClient) => Promise<T>) => Promise<T>
}

type ShareServiceDependencies = {
  database: DatabaseLike
  shareRepository: ShareRepositoryLike
  surveyFileService: SurveyFileServiceLike
}

type PersistShareParams = {
  surveyId: number
  recordUuid: ArenaUuid
  entityDefUuid: ArenaUuid
  entityNodeUuid: ArenaUuid
  pdfBuffer: Buffer
  requestedAccessToken?: string | null
}

const createPdfFile = ({
  recordUuid,
  entityNodeUuid,
  pdfBuffer,
}: {
  recordUuid: ArenaUuid
  entityNodeUuid: ArenaUuid
  pdfBuffer: Buffer
}): SurveyFileSummary =>
  SurveyFile.createFile({
    name: `printable-export-${entityNodeUuid}.pdf`,
    size: Buffer.byteLength(pdfBuffer),
    content: pdfBuffer,
    recordUuid,
    nodeUuid: entityNodeUuid,
    type: SurveyFile.SurveyFileType.printableExportPdf,
  })

const newExpiresAt = (): Date => new Date(Date.now() + ONE_YEAR_MS)
const newAccessToken = (): string => randomBytes(32).toString('base64url')

const isUniqueViolation = (error: unknown): boolean =>
  typeof error === 'object' && error !== null && 'code' in error && error.code === POSTGRES_UNIQUE_VIOLATION

const deleteFile = async (
  { surveyId, fileSummary }: { surveyId: number; fileSummary: SurveyFileSummary },
  { surveyFileService }: ShareServiceDependencies
): Promise<void> => {
  const fileUuid = SurveyFile.getUuid(fileSummary)
  await surveyFileService.deleteFilesAndContentByUuids({
    surveyId,
    fileUuids: [fileUuid],
    fallbackFileSummaries: [fileSummary],
  })
}

const deleteFileBestEffort = async (
  { surveyId, fileSummary }: { surveyId: number; fileSummary: SurveyFileSummary },
  dependencies: ShareServiceDependencies,
  context: string
): Promise<void> => {
  try {
    await deleteFile({ surveyId, fileSummary }, dependencies)
  } catch (error) {
    Logger.warn(
      `${context}: failed to delete survey file ${SurveyFile.getUuid(fileSummary)} for survey ${surveyId}: ${error}`
    )
  }
}

const assertQuotaAllowsInsert = async (
  {
    surveyId,
    pdfBuffer,
    reclaimableBytes = 0,
  }: {
    surveyId: number
    pdfBuffer: Buffer
    reclaimableBytes?: number
  },
  { surveyFileService }: ShareServiceDependencies
): Promise<void> => {
  if (typeof surveyFileService.fetchFilesStatistics !== 'function') {
    return
  }
  const pdfSize = Buffer.byteLength(pdfBuffer)
  const { availableSpace } = await surveyFileService.fetchFilesStatistics({ surveyId })
  if (availableSpace + reclaimableBytes < pdfSize) {
    throw new SystemError('cannotInsertFileExceedingQuota')
  }
}

const persistShareWithPdf = async (
  { surveyId, recordUuid, entityDefUuid, entityNodeUuid, pdfBuffer, requestedAccessToken }: PersistShareParams,
  dependencies: ShareServiceDependencies
): Promise<{ accessToken: string; expiresAt: Date }> => {
  const { database, shareRepository, surveyFileService } = dependencies
  const expiresAt = newExpiresAt()
  const stagedFile = createPdfFile({ recordUuid, entityNodeUuid, pdfBuffer })
  let replacedFileSummary: SurveyFileSummary | null = null
  let accessToken: string

  try {
    accessToken = await database.tx(async (tx) => {
      const existing = await shareRepository.fetchBySurveyRecordEntityNodeForUpdate(
        { surveyId, recordUuid, entityNodeUuid },
        tx
      )

      if (existing) {
        // Missing predecessor (migration / manual cleanup): treat as nothing to replace.
        replacedFileSummary = await surveyFileService.fetchFileSummaryByUuid(surveyId, existing.file_uuid, tx)
      }

      const reclaimableBytes = replacedFileSummary ? SurveyFile.getSize(replacedFileSummary) || 0 : 0
      await assertQuotaAllowsInsert({ surveyId, pdfBuffer, reclaimableBytes }, dependencies)

      const insertedFile = await surveyFileService.insertFile(surveyId, stagedFile, tx)
      const fileUuid = SurveyFile.getUuid(insertedFile)

      if (existing) {
        await shareRepository.updateOnReexport(
          { uuid: existing.uuid, fileUuid, expiresAt, dateModified: new Date() },
          tx
        )
        return existing.access_token
      }

      const accessTokenNew = requestedAccessToken ?? newAccessToken()
      await shareRepository.insert(
        {
          surveyId,
          recordUuid,
          entityDefUuid,
          entityNodeUuid,
          accessToken: accessTokenNew,
          fileUuid,
          contentType: CONTENT_TYPE_PDF,
          expiresAt,
        },
        tx
      )
      return accessTokenNew
    })
  } catch (error) {
    await deleteFileBestEffort(
      { surveyId, fileSummary: stagedFile },
      dependencies,
      'persistShareWithPdf rollback cleanup'
    )
    throw error
  }

  if (replacedFileSummary) {
    // Share already points at the new file; do not fail the export if old-blob cleanup fails.
    await deleteFileBestEffort(
      { surveyId, fileSummary: replacedFileSummary },
      dependencies,
      'persistShareWithPdf superseded file cleanup'
    )
  }
  return { accessToken, expiresAt }
}

/**
 * Creates a printable-export share service with replaceable persistence dependencies.
 */
export const createRecordPrintableExportShareService = ({
  database = db,
  shareRepository = ShareRepository,
  surveyFileService = SurveyFileService,
}: {
  database?: DatabaseLike
  shareRepository?: ShareRepositoryLike
  surveyFileService?: SurveyFileServiceLike
} = {}) => {
  const dependencies: ShareServiceDependencies = { database, shareRepository, surveyFileService }

  const upsertShareWithPdf = async ({
    surveyId,
    recordUuid,
    entityDefUuid,
    entityNodeUuid,
    pdfBuffer,
    accessToken: requestedAccessToken,
  }: {
    surveyId: number
    recordUuid: ArenaUuid
    entityDefUuid: ArenaUuid
    entityNodeUuid: ArenaUuid
    pdfBuffer: Buffer
    accessToken?: string | null
  }) => {
    const params: PersistShareParams = {
      surveyId,
      recordUuid,
      entityDefUuid,
      entityNodeUuid,
      pdfBuffer,
      requestedAccessToken,
    }

    try {
      return await persistShareWithPdf(params, dependencies)
    } catch (error) {
      if (!isUniqueViolation(error)) {
        throw error
      }

      const existing = await shareRepository.fetchBySurveyRecordEntityNode({ surveyId, recordUuid, entityNodeUuid })
      if (!existing) {
        throw error
      }
      return persistShareWithPdf(params, dependencies)
    }
  }

  const fetchValidPdfByToken = async ({
    token,
  }: {
    token: string
  }): Promise<{ buffer: Buffer; contentType: string } | null> => {
    const row = await shareRepository.fetchByAccessToken({ accessToken: token })
    if (!row || new Date(row.expires_at).getTime() <= Date.now()) {
      return null
    }

    const fileSummary = await surveyFileService.fetchFileSummaryByUuid(row.survey_id, row.file_uuid)
    if (!fileSummary) {
      return null
    }
    const buffer = await surveyFileService.fetchFileContentAsBuffer({ surveyId: row.survey_id, fileSummary })
    if (!buffer) {
      return null
    }

    try {
      await shareRepository.incrementDownloadCount({ uuid: row.uuid })
    } catch (error) {
      Logger.warn(`failed to increment download_count for share ${row.uuid}: ${error}`)
    }
    return { buffer, contentType: row.content_type || CONTENT_TYPE_PDF }
  }

  const deleteByRecordUuid = async (
    { surveyId, recordUuid }: { surveyId: number; recordUuid: ArenaUuid },
    client?: DbClient
  ): Promise<void> => {
    const deleted = await shareRepository.deleteByRecordUuid({ surveyId, recordUuid }, client)
    const fileUuids = deleted.map(({ file_uuid: fileUuid }) => fileUuid).filter((uuid): uuid is string => Boolean(uuid))
    if (fileUuids.length > 0) {
      await surveyFileService.deleteFilesAndContentByUuids({ surveyId, fileUuids }, client)
    }
  }

  const deleteByRecordUuids = async (
    { surveyId, recordUuids }: { surveyId: number; recordUuids: ArenaUuid[] },
    client?: DbClient
  ): Promise<void> => {
    if (!recordUuids?.length) {
      return
    }
    const deleted = await shareRepository.deleteByRecordUuids({ surveyId, recordUuids }, client)
    const fileUuids = deleted.map(({ file_uuid: fileUuid }) => fileUuid).filter((uuid): uuid is string => Boolean(uuid))
    if (fileUuids.length > 0) {
      await surveyFileService.deleteFilesAndContentByUuids({ surveyId, fileUuids }, client)
    }
  }

  const incrementDownloadCount = async ({ uuid }: { uuid: ArenaUuid }, client?: DbClient) =>
    shareRepository.incrementDownloadCount({ uuid }, client)

  return {
    deleteByRecordUuid,
    deleteByRecordUuids,
    fetchValidPdfByToken,
    incrementDownloadCount,
    upsertShareWithPdf,
  }
}

export const {
  deleteByRecordUuid,
  deleteByRecordUuids,
  fetchValidPdfByToken,
  incrementDownloadCount,
  upsertShareWithPdf,
} = createRecordPrintableExportShareService()
