import type { Router } from 'express'

import type { ArenaUuid } from '@openforis/arena-core'

import { ExportFileNameGenerator } from '@common/dataExport/exportFileNameGenerator'
import { FileFormats } from '@core/fileFormats'
import { isUuid } from '@core/uuid'
import * as JobUtils from '@server/job/jobUtils'
import * as AuthMiddleware from '@server/modules/auth/authApiMiddleware'
import { sendTempFileToResponse } from '@server/modules/fileDownload/api/fileDownloadApi'
import { requireRecordsReadableByUserGroup } from '@server/modules/record/api/recordQualifierMiddleware'
import * as SurveyService from '@server/modules/survey/service/surveyService'
import * as Request from '@server/utils/request'
import * as DataExportService from '../service/dataExportService'

const checkExportUuid = (exportUuid: ArenaUuid) => {
  if (!isUuid(exportUuid)) {
    throw new Error('Invalid exportUuid specified')
  }
}

export const init = (app: Router) => {
  app.post(
    '/survey/:surveyId/data-export',
    AuthMiddleware.requireRecordsExportPermission,
    requireRecordsReadableByUserGroup,
    (req, res) => {
      const { surveyId, cycle, recordUuids, search, options } = Request.getParams(req)

      const user = Request.getUser(req)

      const job = DataExportService.startCsvDataExportJob({
        user,
        surveyId,
        cycle,
        recordUuids,
        search,
        options,
      })
      res.json({ job: JobUtils.jobToJSON(job) })
    }
  )

  app.post('/survey/:surveyId/data-matrix-export', AuthMiddleware.requireRecordsExportPermission, (req, res) => {
    const { surveyId, cycle, options } = Request.getParams(req)

    const user = Request.getUser(req)

    const job = DataExportService.startDataMatrixExportJob({ user, surveyId, cycle, options })

    res.json({ job: JobUtils.jobToJSON(job) })
  })

  app.post('/survey/:surveyId/data-summary-export', AuthMiddleware.requireRecordAnalysisPermission, (req, res) => {
    const { surveyId, cycle, lang, options } = Request.getParams(req)

    const user = Request.getUser(req)

    const job = DataExportService.startDataSummaryExportJob({ user, surveyId, cycle, lang, options })

    res.json({ job: JobUtils.jobToJSON(job) })
  })

  app.get(
    '/survey/:surveyId/data-summary-export/:exportUuid',
    AuthMiddleware.requireRecordsExportPermission,
    async (req, res) => {
      const { surveyId, cycle, exportUuid } = Request.getParams(req)

      checkExportUuid(exportUuid)

      const survey = await SurveyService.fetchSurveyById({ surveyId })

      const fileFormat = FileFormats.xlsx
      const outputFileName = ExportFileNameGenerator.generate({
        survey,
        cycle,
        fileType: 'DataSummaryExport',
        fileFormat,
        includeTimestamp: true,
      })

      await sendTempFileToResponse({ res, tempFileUuid: exportUuid, fileFormat, outputFileName })
    }
  )
}
