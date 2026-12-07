import type { ArenaSurvey, ArenaUser } from '@openforis/arena-core'

import * as JobManager from '@server/job/jobManager'
import * as OdkImportReportManager from '../manager/odkImportReportManager'

import OdkImportJob from './odkImport/odkImportJob'

/**
 * Starts a background job that imports an uploaded XForm XML file as a new Arena survey.
 * @param params - Function parameters.
 * @param params.user - The user performing the import.
 * @param params.inputFileId - Id of the uploaded XForm file, if not chunked (see TempFileManager.storeJobInputFile).
 * @param params.fileId - Chunked-upload file id, if the file is still being merged.
 * @param params.totalChunks - Total chunk count, if the file is still being merged.
 * @param params.totalFileSize - Total file size, if the file is still being merged.
 * @param params.newSurvey - Optional survey overrides (e.g. { name }).
 * @returns The started job.
 */
export const startOdkImportJob = ({
  user,
  inputFileId,
  fileId,
  totalChunks,
  totalFileSize,
  newSurvey,
}: {
  user: ArenaUser
  inputFileId?: string
  fileId?: string
  totalChunks?: number
  totalFileSize?: number
  newSurvey?: ArenaSurvey
}) => {
  const job = new OdkImportJob({ user, inputFileId, fileId, totalChunks, totalFileSize, newSurvey })

  JobManager.enqueueJob(job)

  return job
}

// REPORT ITEMS

// READ
export const fetchReportItems = OdkImportReportManager.fetchItems
export const fetchReportItemsStream = OdkImportReportManager.fetchItemsStream
export const countReportItems = OdkImportReportManager.countItems

// UPDATE
export const updateReportItem = (surveyId: number, itemId: number, resolved: boolean) =>
  OdkImportReportManager.updateItem(surveyId, itemId, {}, resolved)
