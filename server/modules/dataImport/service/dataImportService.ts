import type { ArenaUser, ArenaUuid } from '@openforis/arena-core'
import { Authorizer } from '@openforis/arena-core'

import * as Survey from '@core/survey/survey'
import * as User from '@core/user/user'
import * as JobManager from '@server/job/jobManager'
import CollectDataImportJob from '@server/modules/collectImport/service/collectImport/collectDataImportJob'
import DataImportValidationJob from '@server/modules/dataImport/service/dataImportValidationJob'
import * as SurveyManager from '@server/modules/survey/manager/surveyManager'
import UnauthorizedError from '@server/utils/unauthorizedError'

import DataImportJob from './dataImportJob/dataImportJob'

/**
 * Checks that the user can use the specified Collect data import options (the UI offers them only to some users).
 * @param {!object} params - The parameters.
 * @param {!object} params.user - The user starting the import.
 * @param {boolean} [params.deleteAllRecords] - Whether all the records of the cycle will be deleted before the import.
 * @returns {Promise<void>} - Resolves if the options are allowed.
 * @throws {UnauthorizedError} If the user cannot use the options.
 */
const checkCollectDataImportOptions = async ({
  user,
  surveyId,
  deleteAllRecords = false,
}: {
  user: ArenaUser
  surveyId: number
  deleteAllRecords?: boolean
}) => {
  if (!deleteAllRecords) return
  const surveyInfo = Survey.getSurveyInfo(await SurveyManager.fetchSurveyById({ surveyId }))
  if (!Authorizer.canEditSurvey(user, surveyInfo)) {
    throw new UnauthorizedError(User.getName(user))
  }
}

/**
 * Starts the import of the records of a Collect backup file.
 * @param {!object} params - The parameters.
 * @param {!object} params.user - The user starting the import.
 * @param {!string} params.inputFileId - Id of the uploaded Collect backup file (see TempFileManager.storeJobInputFile).
 * @param {boolean} [params.deleteAllRecords] - Whether all the records of the cycle will be deleted before the import.
 * @param {string} [params.cycle] - The cycle to import the records into.
 * @param {boolean} [params.forceImport] - Whether to import data from a Collect survey with a different URI.
 * @returns {Promise<object>} - The started job.
 * @throws {UnauthorizedError} If the user cannot use the specified options.
 */
export const startCollectDataImportJob = async ({
  user,
  surveyId,
  inputFileId,
  deleteAllRecords,
  cycle,
  forceImport,
}: {
  user: ArenaUser
  surveyId: number
  inputFileId: string
  deleteAllRecords: boolean
  cycle: string
  forceImport: boolean
}) => {
  await checkCollectDataImportOptions({ user, surveyId, deleteAllRecords })

  const job = new CollectDataImportJob({
    user,
    surveyId,
    inputFileId,
    deleteAllRecords,
    cycle,
    forceImport,
  })
  JobManager.enqueueJob(job)
  return job
}

/**
 * Checks that the user can use the specified flat data (CSV/Excel) import options: the UI offers some of them only to system admins.
 * @param {!object} params - The parameters.
 * @param {!object} params.user - The user starting the import.
 * @param {boolean} [params.includeFiles] - Whether files are imported too.
 * @param {boolean} [params.deleteExistingEntities] - Whether the existing entities will be deleted.
 * @throws {UnauthorizedError} If the user cannot use the options.
 */
export const checkFlatDataImportOptions = ({
  user,
  includeFiles = false,
  deleteExistingEntities = false,
}: {
  user: ArenaUser
  includeFiles?: boolean
  deleteExistingEntities?: boolean
}) => {
  if ((includeFiles || deleteExistingEntities) && !User.isSystemAdmin(user)) {
    throw new UnauthorizedError(User.getName(user))
  }
}

export const startFlatDataImportJob = ({
  user,
  surveyId,
  inputFileId,
  fileId,
  totalChunks,
  totalFileSize,
  fileFormat,
  cycle,
  nodeDefUuid,
  recordUuid,
  parentNodeUuid,
  dryRun = false,
  insertNewRecords = false,
  insertMissingNodes = false,
  updateRecordsInAnalysis = false,
  includeFiles = false,
  deleteExistingEntities = false,
  abortOnErrors = true,
}: {
  user: ArenaUser
  surveyId: number
  inputFileId?: string
  fileId?: string
  totalChunks?: number
  totalFileSize?: number
  fileFormat: string
  cycle: string
  nodeDefUuid: ArenaUuid
  recordUuid?: ArenaUuid
  parentNodeUuid?: ArenaUuid
  dryRun?: boolean
  insertNewRecords?: boolean
  insertMissingNodes?: boolean
  updateRecordsInAnalysis?: boolean
  includeFiles?: boolean
  deleteExistingEntities?: boolean
  abortOnErrors?: boolean
}) => {
  checkFlatDataImportOptions({ user, includeFiles, deleteExistingEntities })

  const jobParams = {
    user,
    surveyId,
    inputFileId,
    fileId,
    totalChunks,
    totalFileSize,
    fileFormat,
    cycle,
    nodeDefUuid,
    recordUuid,
    parentNodeUuid,
    dryRun,
    insertNewRecords,
    insertMissingNodes,
    updateRecordsInAnalysis,
    includeFiles,
    deleteExistingEntities,
    abortOnErrors,
  }
  const job = dryRun ? new DataImportValidationJob(jobParams) : new DataImportJob(jobParams)
  JobManager.enqueueJob(job)
  return job
}
