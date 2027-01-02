import type { Router } from 'express'

import * as Survey from '@core/survey/survey'
import SystemError, { StatusCodes } from '@core/systemError'
import * as JobUtils from '@server/job/jobUtils'
import {
  processChunkedFileForBackgroundMerge,
  storeUploadedFileForJob,
} from '@server/modules/file/service/requestChunkedFileProcessor'
import * as Request from '@server/utils/request'
import {
  requireRecordCreatePermission,
  requireRecordEditPermission,
} from '../../auth/authApiMiddleware'
import * as SurveyManager from '../../survey/manager/surveyManager'
import * as DataImportService from '../service/dataImportService'
import { DataImportTemplateService } from '../service/dataImportTemplateService'
import { assertTableImportAllowed, parseTableImportDestination } from '../service/tableImportDestination'

const uriPrefix = '/survey/:surveyId/data-import'

export const init = (app: Router) => {
  app.post(`${uriPrefix}/collect`, requireRecordCreatePermission, async (req, res) => {
    const user = Request.getUser(req)
    const { surveyId, deleteAllRecords, cycle, forceImport } = Request.getParams(req)
    const inputFileId = await storeUploadedFileForJob(req)

    const job = await DataImportService.startCollectDataImportJob({
      user,
      surveyId,
      inputFileId,
      deleteAllRecords,
      cycle,
      forceImport,
    })
    const jobSerialized = JobUtils.jobToJSON(job)
    res.json({ job: jobSerialized })
  })

  const requireFlatDataImportPermission = (req, res, next) => {
    const { recordUuid, parentNodeUuid } = Request.getParams(req)
    if (recordUuid || parentNodeUuid) {
      return requireRecordEditPermission(req, res, next)
    }
    return requireRecordCreatePermission(req, res, next)
  }

  app.post(`${uriPrefix}/flat-data`, requireFlatDataImportPermission, async (req, res) => {
    const user = Request.getUser(req)
    const {
      fileFormat,
      surveyId,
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
    } = Request.getParams(req)

    // rejected on the first chunk, before the whole file is uploaded
    DataImportService.checkFlatDataImportOptions({ user, includeFiles, deleteExistingEntities })

    const tempFile = await processChunkedFileForBackgroundMerge({ req })
    if (tempFile) {
      const job = DataImportService.startFlatDataImportJob({
        user,
        surveyId,
        ...tempFile,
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
      })
      const jobSerialized = JobUtils.jobToJSON(job)
      res.json({ job: jobSerialized })
    } else {
      res.json({ chunkProcessing: true })
    }
  })

  app.get(`${uriPrefix}/flat-data/template`, requireRecordCreatePermission, async (req, res) => {
    const { surveyId, nodeDefUuid, cycle, includeFiles, fileFormat } = Request.getParams(req)

    await DataImportTemplateService.exportDataImportTemplate({
      surveyId,
      cycle,
      nodeDefUuid,
      includeFiles,
      fileFormat,
      res,
    })
  })

  app.get(`${uriPrefix}/flat-data/table-template`, requireRecordEditPermission, async (req, res) => {
    const { surveyId, nodeDefUuid, cycle, fileFormat, recordUuid, parentNodeUuid } = Request.getParams(req)
    const destination = parseTableImportDestination({ recordUuid, parentNodeUuid, nodeDefUuid })
    if (!destination) {
      throw new SystemError(
        'Table import requires both recordUuid and parentNodeUuid',
        {},
        StatusCodes.BAD_REQUEST
      )
    }
    const survey = await SurveyManager.fetchSurveyAndNodeDefsBySurveyId({ surveyId, cycle })
    assertTableImportAllowed({ nodeDef: Survey.getNodeDefByUuid(destination.nodeDefUuid)(survey) })
    await DataImportTemplateService.exportDataImportTemplate({
      surveyId,
      cycle,
      nodeDefUuid,
      includeFiles: false,
      fileFormat,
      omitAncestorKeys: true,
      res,
    })
  })

  app.get(`${uriPrefix}/flat-data/templates`, requireRecordCreatePermission, async (req, res) => {
    const { surveyId, cycle, includeFiles, fileFormat } = Request.getParams(req)

    await DataImportTemplateService.exportAllDataImportTemplates({ surveyId, cycle, fileFormat, includeFiles, res })
  })
}
