import type { ArenaUser } from '@openforis/arena-core'

import type { SurveyCompareResult } from '@core/survey/surveyCompare'
import * as JobManager from '@server/job/jobManager'
import * as TempFileManager from '@server/modules/file/manager/tempFileManager'

import SurveyCompareApplyJob from './surveyCompareApplyJob'
import SurveyCompareJob from './surveyCompareJob'
import { readKeptJson } from './surveyCompareSource'

export const startSurveyCompareJob = (params: {
  user: ArenaUser
  surveyId: number
  inputFileId?: string
  fileId?: string
  totalChunks?: number
  totalFileSize?: number
  sourceFileId?: string
  sourceSurveyId?: number
  manualMatches?: Record<string, string>
}) => JobManager.enqueueJob(new SurveyCompareJob(params))

export const startSurveyCompareApplyJob = (params: {
  user: ArenaUser
  surveyId: number
  sourceFileId?: string
  sourceSurveyId?: number
  selectedIds: string[]
  manualMatches?: Record<string, string>
}) => JobManager.enqueueJob(new SurveyCompareApplyJob(params))

/**
 * Reads the result of a comparison; it is read only once, so it is deleted afterwards.
 * @param {object} params - The parameters.
 * @param {string} params.resultFileId - Id of the result file kept in the temp storage.
 * @returns {Promise<SurveyCompareResult>} - The comparison result.
 */
export const readSurveyCompareResult = async ({ resultFileId }: { resultFileId: string }) => {
  const result = await readKeptJson<SurveyCompareResult>({ fileId: resultFileId })
  await TempFileManager.deletePendingImportFileIfAny({ fileId: resultFileId })
  return result
}
