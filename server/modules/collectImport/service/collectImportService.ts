import type { ArenaSurvey, ArenaUser } from '@openforis/arena-core'

import * as A from '@core/arena'
import * as Survey from '@core/survey/survey'
import { db, DbClient } from '@server/db/db'
import * as JobManager from '@server/job/jobManager'
import * as SurveyManager from '../../survey/manager/surveyManager'
import * as CollectImportReportManager from '../manager/collectImportReportManager'

import CollectImportJob from './collectImport/collectImportJob'

// COLLECT SURVEY IMPORT
export const startCollectImportJob = ({
  user,
  inputFileId,
  fileId,
  totalChunks,
  totalFileSize,
  newSurvey,
  options,
}: {
  user: ArenaUser
  inputFileId?: string
  fileId?: string
  totalChunks?: number
  totalFileSize?: number
  newSurvey: ArenaSurvey
  options: { includeData?: boolean }
}) => {
  const job = new CollectImportJob({ user, inputFileId, fileId, totalChunks, totalFileSize, newSurvey, options })

  JobManager.enqueueJob(job)

  return job
}

// REPORT ITEMS

// CREATE
export const insertReportItem = CollectImportReportManager.insertItem

// READ
export const fetchReportItems = CollectImportReportManager.fetchItems
export const countReportItems = CollectImportReportManager.countItems
export const fetchReportItemsStream = CollectImportReportManager.fetchItemsStream

// UPDATE
export const updateReportItem = (
  user: ArenaUser,
  surveyId: number,
  itemId: number,
  props: Record<string, any>,
  resolved: boolean,
  client: DbClient = db
) =>
  client.tx(async (tx) => {
    // 1. update import report item
    const itemUpdated = await CollectImportReportManager.updateItem(surveyId, itemId, props, resolved, tx)

    // 2. update survey collect report items count
    const survey = await SurveyManager.fetchSurveyById({ surveyId, draft: true }, tx)
    const surveyInfo = Survey.getSurveyInfo(survey)
    const collectReport = Survey.getCollectReport(surveyInfo)
    const issuesResolved = A.propOr(0, Survey.collectReportKeys.issuesResolved)(collectReport)
    const issuesResolvedUpdated = issuesResolved + (resolved ? 1 : -1)

    const collectReportUpdated = {
      ...collectReport,
      [Survey.collectReportKeys.issuesResolved]: issuesResolvedUpdated,
    }
    await SurveyManager.updateSurveyProp(user, surveyId, Survey.infoKeys.collectReport, collectReportUpdated, false, tx)

    return itemUpdated
  })
