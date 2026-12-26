import exifr from 'exifr'
import type { Router } from 'express'

import { ArenaUuid, Authorizer, Objects } from '@openforis/arena-core'
import { Requests } from '@openforis/arena-server'

import { ExportFileNameGenerator } from '@common/dataExport/exportFileNameGenerator'
import { minMobileAppVersionRecordsDownload } from '@common/mobile'
import { NodesBatchLimits } from '@common/record/nodesBatchLimits'
import * as DateUtils from '@core/dateUtils'
import { FileFormats } from '@core/fileFormats'
import * as ProcessUtils from '@core/processUtils'
import * as Node from '@core/record/node'
import * as Record from '@core/record/record'
import * as Survey from '@core/survey/survey'
import * as SurveyFile from '@core/survey/surveyFile'
import * as User from '@core/user/user'
import * as JobUtils from '@server/job/jobUtils'
import { isDefaultOutputFileName } from '@server/job/zipFileCreatorBaseJob'
import * as TempFileManager from '@server/modules/file/manager/tempFileManager'
import * as SurveyFileService from '@server/modules/survey/service/surveyFileService'
import * as SurveyService from '@server/modules/survey/service/surveyService'
import * as FileUtils from '@server/utils/file/fileUtils'
import * as Request from '@server/utils/request'
import * as Response from '@server/utils/response'
import { sendFile, sendOk, setContentTypeFile } from '@server/utils/response'
import { sendRouteError } from '@server/utils/sendRouteError'
import { StreamUtils } from '@server/utils/streamUtils'
import UnauthorizedError from '@server/utils/unauthorizedError'
import { assertFeatureEnabled } from '../../ai/service/featureGate'
import {
  requireRecordAnalysisPermission,
  requireRecordCleansePermission,
  requireRecordCreatePermission,
  requireRecordEditPermission,
  requireRecordListExportPermission,
  requireRecordListViewPermission,
  requireRecordOwnerChangePermission,
  requireRecordsEditPermission,
  requireRecordsExportPermission,
  requireRecordsMergePermission,
  requireRecordStepEditPermission,
  requireRecordViewPermission,
  requireSurveyViewPermission,
} from '../../auth/authApiMiddleware'
import { requireMobileAppMinVersion } from '../../mobile/api/mobileAppVersionMiddleware'
import { createImageThumbnail, imageThumbnailContentType } from '../service/imageThumbnail'
import * as RecordService from '../service/recordService'
import { parseNodesBatchRequest } from '../service/update/nodesBatch/nodesBatchRequest'
import { NodesBatchMessageKeys } from '../service/update/nodesBatch/nodesBatchTypes'

import { requireNodeUuidBelongsToRecord } from './recordNodeOwnership'
import { requireNotOwnedRecordsViewAllowed, requireNotOwnedRecordViewAllowed } from './recordOwnerMiddleware'
import {
  getPendingNodeFromBody,
  requireMergeRecordsMatchUserGroupQualifiers,
  requireRecordMatchesUserGroupQualifiers,
  requireRecordReadableByUserGroup,
  requireRecordsMatchUserGroupQualifiers,
  requireRecordsReadableByUserGroup,
} from './recordQualifierMiddleware'

const fetchRecordNodeFileAsStream = async ({
  surveyId,
  recordUuid,
  nodeUuid,
}: {
  surveyId: number
  recordUuid: ArenaUuid
  nodeUuid: ArenaUuid
}) => {
  const node = await RecordService.fetchNodeByUuid(surveyId, nodeUuid)
  // permissions are checked on recordUuid: the node must belong to that record
  const fileUuid = node && Node.getRecordUuid(node) === recordUuid ? Node.getFileUuid(node) : null
  const file = fileUuid ? await SurveyFileService.fetchFileSummaryByUuid(surveyId, fileUuid) : null
  if (file) {
    const fileName = await RecordService.generateNodeFileNameForDownload({ surveyId, nodeUuid, file })
    const contentStream = await SurveyFileService.fetchFileContentAsStream({ surveyId, fileSummary: file })
    if (!contentStream) {
      // the file is registered but its content is missing from the storage (e.g. deleted from the S3 bucket)
      throw Object.assign(new Error(`File content not found for node ${nodeUuid}`), { statusCode: 404 })
    }
    return { fileName, file, contentStream }
  } else {
    throw Object.assign(new Error(`File not found for node ${nodeUuid}`), { statusCode: 404 })
  }
}

export const init = (app: Router) => {
  // ==== CREATE
  app.post('/survey/:surveyId/record', requireRecordCreatePermission, async (req, res) => {
    const user = Request.getUser(req)
    const { surveyId } = Request.getParams(req)
    const recordToCreate = Request.getBody(req)

    if (Record.getOwnerUuid(recordToCreate) !== User.getUuid(user)) {
      throw new Error('Error record create. User is different')
    }
    if (Record.isPreview(recordToCreate) && !(await RecordService.canCreateRecordPreview({ user, surveyId }))) {
      throw new UnauthorizedError(User.getName(user))
    }

    await RecordService.createRecord({ user, surveyId, recordToCreate })

    sendOk(res)
  })

  app.post('/survey/:surveyId/record/fromspditem', requireRecordCreatePermission, async (req, res) => {
    const user = Request.getUser(req)
    const { surveyId, cycle, itemUuid } = Request.getParams(req)

    const recordUuid = await RecordService.createRecordFromSamplingPointDataItem({ user, surveyId, cycle, itemUuid })

    res.json(recordUuid)
  })

  app.post(
    '/survey/:surveyId/record/:recordUuid/node',
    requireRecordEditPermission,
    requireRecordMatchesUserGroupQualifiers,
    async (req, res) => {
      const user = Request.getUser(req)
      const { surveyId, recordUuid, cycle, draft, timezoneOffset, lang, clearNonApplicableValuesConfirmed } =
        Request.getParams(req)
      // read like the qualifier middleware (body only), so the saved node is the checked one
      const node = getPendingNodeFromBody(req)
      // permissions are checked on recordUuid: the node must belong to that record
      if (!node || Node.getRecordUuid(node) !== recordUuid) {
        throw new UnauthorizedError(User.getName(Request.getUser(req)))
      }
      const file = Request.getFile(req)
      const socketId = Request.getSocketId(req)

      await RecordService.persistNode({
        socketId,
        user,
        surveyId,
        cycle,
        draft,
        node,
        file,
        timezoneOffset,
        lang,
        clearNonApplicableValuesConfirmed,
      })

      sendOk(res)
    }
  )

  // batch attribute value edits (assistant record-edit change sets): synchronous, one result per edit
  app.post(
    '/survey/:surveyId/records/nodes/update',
    requireSurveyViewPermission,
    requireRecordCleansePermission,
    async (req, res) => {
      try {
        const user = Request.getUser(req)
        // the edits come from the assistant: the AI switches (server and user) apply, as for the gateway
        assertFeatureEnabled('assistantCleaning', user)
        const { surveyId, timezoneOffset = null, lang = null } = Request.getParams(req)
        const surveyInfo = await SurveyService.fetchSurveyById({ surveyId: Number(surveyId) })
        const { cycle, edits } = parseNodesBatchRequest(Request.getBody(req), Survey.getCycleKeys(surveyInfo))

        const results = await RecordService.updateNodesBatch({
          user,
          surveyId: Number(surveyId),
          cycle,
          edits,
          timezoneOffset,
          lang,
        })
        res.json({ results })
      } catch (error) {
        // sendErr (not next(error)): the error middleware runs before these routes, so next(error) would
        // lose the key of the parser's 400 SystemError
        sendRouteError({
          res,
          error,
          unexpectedKey: NodesBatchMessageKeys.unexpected,
          context: 'batch record edit',
          retryAfterSeconds: NodesBatchLimits.busyRetryAfterSeconds,
        })
      }
    }
  )

  app.post('/survey/:surveyId/records/clone', requireRecordAnalysisPermission, (req, res) => {
    const user = Request.getUser(req)
    const { surveyId, cycleFrom, cycleTo, recordsUuids } = Request.getParams(req)

    const job = RecordService.startRecordsCloneJob({ user, surveyId, cycleFrom, cycleTo, recordsUuids })
    const jobSerialized = JobUtils.jobToJSON(job)
    res.json({ job: jobSerialized })
  })

  app.post('/survey/:surveyId/records/validate', requireRecordAnalysisPermission, (req, res) => {
    const user = Request.getUser(req)
    const { surveyId } = Request.getParams(req)

    const job = RecordService.startRecordsValidationJob({ user, surveyId })
    const jobSerialized = JobUtils.jobToJSON(job)
    res.json({ job: jobSerialized })
  })

  // ==== READ

  const determineOwnerUuidForQuery = async ({ req, surveyId }) => {
    const user = Request.getUser(req)
    const surveyInfo = await SurveyService.fetchSurveyById({ surveyId })
    const canViewNotOwnedRecords = Authorizer.canViewNotOwnedRecords(user, surveyInfo)
    return canViewNotOwnedRecords ? null : User.getUuid(user)
  }

  app.get('/survey/:surveyId/records/count', requireRecordListViewPermission, async (req, res) => {
    const { surveyId, cycle, search } = Request.getParams(req)

    const ownerUuid = await determineOwnerUuidForQuery({ req, surveyId })
    const count = await RecordService.countRecordsBySurveyId({ surveyId, cycle, search, ownerUuid })
    res.json({ count })
  })

  app.get('/survey/:surveyId/records/count/by-step', requireRecordListViewPermission, async (req, res) => {
    const { surveyId, cycle } = Request.getParams(req)

    const countsByStep = await RecordService.countRecordsBySurveyIdGroupedByStep({ surveyId, cycle })
    res.json(countsByStep)
  })

  app.get(
    '/survey/:surveyId/record',
    requireRecordListViewPermission,
    requireNotOwnedRecordViewAllowed,
    requireRecordReadableByUserGroup,
    async (req, res) => {
      const { surveyId, recordUuid } = Request.getParams(req)
      const user = Request.getUser(req)

      const record = await RecordService.fetchRecordAndNodesByUuid({ surveyId, recordUuid, user })
      res.json(record)
    }
  )

  app.get('/survey/:surveyId/records', requireRecordListViewPermission, async (req, res) => {
    const { surveyId } = Request.getParams(req)

    const ownerUuid = await determineOwnerUuidForQuery({ req, surveyId })
    const recordsSummary = await RecordService.fetchRecordsUuidAndCycle({ surveyId, ownerUuid })
    res.json(recordsSummary)
  })

  app.get('/survey/:surveyId/records/summary/count', requireRecordListViewPermission, async (req, res) => {
    const { surveyId, cycle, search } = Request.getParams(req)
    const user = Request.getUser(req)

    const ownerUuid = await determineOwnerUuidForQuery({ req, surveyId })
    const count = await RecordService.countRecordsBySurveyId({ surveyId, cycle, search, ownerUuid, user })
    res.json({ count })
  })

  app.get('/survey/:surveyId/records/summary', requireRecordListViewPermission, async (req, res) => {
    const { surveyId, cycle, includeCounts, limit, offset, recordUuid, sortBy, sortOrder, search } =
      Request.getParams(req)
    const user = Request.getUser(req)

    const ownerUuid = await determineOwnerUuidForQuery({ req, surveyId })

    const recordsSummary = await RecordService.fetchRecordsSummaryBySurveyId({
      surveyId,
      cycle,
      includeCounts,
      offset,
      limit,
      ownerUuid,
      recordUuid,
      sortBy,
      sortOrder,
      search,
      user,
    })
    res.json(recordsSummary)
  })

  app.get('/survey/:surveyId/records/summary/export', requireRecordListExportPermission, async (req, res) => {
    const { surveyId, cycle, fileFormat = FileFormats.xlsx } = Request.getParams(req)
    const user = Request.getUser(req)

    const ownerUuid = await determineOwnerUuidForQuery({ req, surveyId })
    await RecordService.exportRecordsSummary({ res, surveyId, cycle, fileFormat, ownerUuid, user })
  })

  app.get('/survey/:surveyId/records/dashboard/count', requireRecordListViewPermission, async (req, res) => {
    const { surveyId, cycle, from, to, addDate = false, countType = 'default' } = Request.getParams(req)

    let counts
    switch (countType) {
      case 'user':
        counts = addDate
          ? await RecordService.fetchRecordCreatedCountsByDatesAndUser(surveyId, cycle, from, to)
          : await RecordService.fetchRecordCreatedCountsByUser(surveyId, cycle, from, to)
        break
      case 'step':
        counts = await RecordService.fetchRecordCountsByStep(surveyId, cycle)
        break
      default:
        counts = await RecordService.fetchRecordCreatedCountsByDates(surveyId, cycle, from, to)
        break
    }

    res.json(counts)
  })

  // export of the specified records in Arena format (zip file that can be imported into Arena and Arena Mobile)
  const startSelectedRecordsExport = (req, res) => {
    const { surveyId } = Request.getParams(req)
    const recordUuids = Request.getJsonParam(req, 'recordUuids')
    // uuids of the files the client already has: their content is left out of the exported file
    const excludedFileUuids = Request.getJsonParam(req, 'excludedFileUuids', [])
    const user = Request.getUser(req)

    if (Objects.isEmpty(recordUuids)) {
      throw new Error('record uuids not specified')
    }

    const job = RecordService.startRecordsExportJob({ user, surveyId, recordUuids, excludedFileUuids })
    res.json({ job: JobUtils.jobToJSON(job) })
  }

  // used by Arena Mobile to download records
  app.post(
    '/survey/:surveyId/records/export',
    requireRecordsExportPermission,
    requireMobileAppMinVersion(minMobileAppVersionRecordsDownload),
    requireNotOwnedRecordsViewAllowed,
    requireRecordsReadableByUserGroup,
    startSelectedRecordsExport
  )

  // used by Arena web: no mobile app version check
  app.post(
    '/survey/:surveyId/records/export-selected',
    requireRecordsExportPermission,
    requireNotOwnedRecordsViewAllowed,
    requireRecordsReadableByUserGroup,
    startSelectedRecordsExport
  )

  // download generated record export file
  app.get('/survey/:surveyId/records/export/download', requireRecordsExportPermission, (req, res) => {
    const { surveyId, surveyName, fileName } = Request.getParams(req)
    // only files generated by the records export job of this survey (see ZipFileCreatorBaseJob)
    if (!isDefaultOutputFileName({ fileName, surveyId })) {
      throw new Error(`Invalid file name: ${fileName}`)
    }
    const path = FileUtils.join(ProcessUtils.ENV.tempFolder, fileName)
    const prefix = 'arena_records'
    const date = DateUtils.nowFormatDefault()
    sendFile({ res, path, name: `${prefix}_${surveyName}_${date}.zip` })
  })

  app.get(
    '/survey/:surveyId/record/:recordUuid/nodes/:nodeUuid/file',
    requireRecordViewPermission,
    requireNodeUuidBelongsToRecord,
    requireNotOwnedRecordViewAllowed,
    requireRecordReadableByUserGroup,
    async (req, res) => {
      const { surveyId, recordUuid, nodeUuid } = Request.getParams(req)

      const { fileName, file, contentStream } = await fetchRecordNodeFileAsStream({ surveyId, recordUuid, nodeUuid })
      setContentTypeFile({ res, fileName, fileSize: SurveyFile.getSize(file) })
      Response.sendStream({ res, stream: contentStream })
    }
  )

  app.get(
    '/survey/:surveyId/record/:recordUuid/nodes/:nodeUuid/file-thumbnail',
    requireRecordViewPermission,
    requireNodeUuidBelongsToRecord,
    requireNotOwnedRecordViewAllowed,
    requireRecordReadableByUserGroup,
    async (req, res) => {
      const { surveyId, recordUuid, nodeUuid, fileUuid } = Request.getParams(req)

      const { fileName, file, contentStream } = await fetchRecordNodeFileAsStream({ surveyId, recordUuid, nodeUuid })
      const content = await StreamUtils.readStreamToBuffer(contentStream)
      const thumbnail = await createImageThumbnail(content)

      // the content of a file never changes, but the node can have another file than the requested one (just replaced)
      const cacheable = fileUuid === SurveyFile.getUuid(file)
      res.setHeader('Cache-Control', cacheable ? 'private, max-age=31536000' : 'no-store')
      // original image when the thumbnail cannot be created: the client may be able to show it (e.g. HEIC)
      Response.sendFileContent({
        res,
        fileName,
        content: thumbnail ?? content,
        contentSize: (thumbnail ?? content).length,
        contentType: thumbnail ? imageThumbnailContentType : null,
      })
    }
  )

  app.get(
    '/survey/:surveyId/record/:recordUuid/nodes/:nodeUuid/file-exif',
    requireRecordViewPermission,
    requireNodeUuidBelongsToRecord,
    requireNotOwnedRecordViewAllowed,
    requireRecordReadableByUserGroup,
    async (req, res) => {
      let tempFilePath
      try {
        const { surveyId, recordUuid, nodeUuid } = Request.getParams(req)
        const { contentStream } = await fetchRecordNodeFileAsStream({ surveyId, recordUuid, nodeUuid })
        ;({ tempFilePath } = await FileUtils.writeStreamToTempFile(contentStream))
        const info = await exifr.parse(tempFilePath)
        res.json(info)
      } finally {
        if (tempFilePath) {
          FileUtils.deleteFile(tempFilePath)
        }
      }
    }
  )

  app.get('/survey/:surveyId/validationReport', requireRecordListViewPermission, async (req, res) => {
    const { surveyId, offset, limit, cycle, recordUuid, sortBy, sortOrder } = Request.getParams(req)
    const query = Request.getJsonParam(req, 'query')
    const attributeDefUuids = Request.getJsonParam(req, 'attributeDefUuids')
    const messageTypeKeys = Request.getJsonParam(req, 'messageTypeKeys')
    const user = Request.getUser(req)

    const list = await RecordService.fetchValidationReport({
      user,
      surveyId,
      cycle,
      offset,
      limit,
      recordUuid,
      query,
      attributeDefUuids,
      messageTypeKeys,
      sortBy,
      sortOrder,
    })

    res.json({ list })
  })

  app.get('/survey/:surveyId/validationReport/count', requireRecordListViewPermission, async (req, res) => {
    const { surveyId, cycle, recordUuid } = Request.getParams(req)
    const query = Request.getJsonParam(req, 'query')
    const attributeDefUuids = Request.getJsonParam(req, 'attributeDefUuids')
    const messageTypeKeys = Request.getJsonParam(req, 'messageTypeKeys')
    const user = Request.getUser(req)

    const count = await RecordService.countValidationReportItems({
      user,
      surveyId,
      cycle,
      recordUuid,
      query,
      attributeDefUuids,
      messageTypeKeys,
    })

    res.json({ count })
  })

  app.post('/survey/:surveyId/validationReport/start-export', requireRecordListViewPermission, (req, res) => {
    const user = Request.getUser(req)
    const { surveyId, cycle, lang, recordUuid, fileFormat = FileFormats.xlsx } = Request.getParams(req)
    const query = Request.getJsonParam(req, 'query')
    const attributeDefUuids = Request.getJsonParam(req, 'attributeDefUuids')
    const messageTypeKeys = Request.getJsonParam(req, 'messageTypeKeys')

    const job = RecordService.startValidationReportGenerationJob({
      user,
      surveyId,
      cycle,
      lang,
      recordUuid,
      query,
      attributeDefUuids,
      messageTypeKeys,
      fileFormat,
    })
    res.json(JobUtils.jobToJSON(job))
  })

  app.get('/survey/:surveyId/validationReport/download', async (req, res) => {
    const { surveyId, cycle, tempFileName, fileFormat = FileFormats.xlsx } = Request.getParams(req)

    const filePath = await TempFileManager.getJobOutputFilePath({ fileName: tempFileName })

    const survey = await SurveyService.fetchSurveyById({ surveyId })
    const outputName = ExportFileNameGenerator.generate({ survey, cycle, fileType: 'ValidationReport', fileFormat })
    Response.sendFile({ name: outputName, fileFormat, path: filePath, res })
  })

  app.get(
    '/survey/:surveyId/record/:recordUuid/export/docx',
    requireRecordViewPermission,
    requireNotOwnedRecordViewAllowed,
    requireRecordReadableByUserGroup,
    async (req, res) => {
      const user = Request.getUser(req)
      const { surveyId, recordUuid, lang, exportScope, entityDefUuid, entityNodeUuid, orientation, includeQrCode } =
        Request.getParams(req)
      const serverUrl = Request.getPublicServerUrl(req)

      await RecordService.exportRecordDocx({
        user,
        surveyId,
        recordUuid,
        lang,
        exportScope,
        entityDefUuid,
        entityNodeUuid,
        orientation,
        includeQrCode: includeQrCode === true,
        serverUrl,
        outputStream: res,
      })
    }
  )

  app.get(
    '/survey/:surveyId/record/:recordUuid/export/pdf',
    requireRecordViewPermission,
    requireNotOwnedRecordViewAllowed,
    requireRecordReadableByUserGroup,
    async (req, res) => {
      const user = Request.getUser(req)
      const { surveyId, recordUuid, lang, exportScope, entityDefUuid, entityNodeUuid, orientation, includeQrCode } =
        Request.getParams(req)
      const serverUrl = Request.getPublicServerUrl(req)

      await RecordService.exportRecordPdf({
        user,
        surveyId,
        recordUuid,
        lang,
        exportScope,
        entityDefUuid,
        entityNodeUuid,
        orientation,
        includeQrCode: includeQrCode === true,
        serverUrl,
        outputStream: res,
      })
    }
  )

  // ==== UPDATE

  // RECORD promote / demote
  app.post(
    '/survey/:surveyId/record/:recordUuid/step',
    requireRecordStepEditPermission,
    requireRecordMatchesUserGroupQualifiers,
    async (req, res) => {
      const { surveyId, recordUuid, step } = Request.getParams(req)
      const user = Request.getUser(req)

      await RecordService.updateRecordStep(user, surveyId, recordUuid, step)

      sendOk(res)
    }
  )

  // RECORD Check in / out
  app.post(
    '/survey/:surveyId/record/:recordUuid/checkin',
    requireRecordViewPermission,
    requireNotOwnedRecordViewAllowed,
    requireRecordReadableByUserGroup,
    async (req, res) => {
      const { surveyId, recordUuid, draft, timezoneOffset, lang } = Request.getParams(req)
      const user = Request.getUser(req)
      const socketId = Request.getSocketId(req)

      const record = await RecordService.checkIn({
        socketId,
        user,
        surveyId,
        recordUuid,
        draft,
        timezoneOffset,
        lang,
      })

      res.json({ record })
    }
  )

  app.post('/survey/:surveyId/record/:recordUuid/checkout', requireRecordViewPermission, async (req, res) => {
    const user = Request.getUser(req)
    const { surveyId, recordUuid } = Request.getParams(req)
    const socketId = Request.getSocketId(req)

    await RecordService.checkOut(socketId, user, surveyId, recordUuid)

    sendOk(res)
  })

  // update records' step in batch from one step into another
  app.post(
    '/survey/:surveyId/records/step',
    requireRecordAnalysisPermission,
    requireRecordsMatchUserGroupQualifiers,
    async (req, res) => {
      const user = Request.getUser(req)
      const { surveyId, cycle, stepFrom, stepTo, recordUuids } = Request.getParams(req)

      const { count } = await RecordService.updateRecordsStep({
        user,
        surveyId,
        cycle,
        stepFrom,
        stepTo,
        recordUuids,
      })

      res.json({ count })
    }
  )

  app.post(
    '/survey/:surveyId/record/:recordUuid/owner',
    requireRecordOwnerChangePermission,
    requireRecordMatchesUserGroupQualifiers,
    async (req, res) => {
      const { surveyId, recordUuid, ownerUuid } = Request.getParams(req)
      const user = Request.getUser(req)

      await RecordService.updateRecordOwner({ user, surveyId, recordUuid, ownerUuid })

      sendOk(res)
    }
  )

  app.post(
    '/survey/:surveyId/records/merge',
    requireRecordsMergePermission,
    requireMergeRecordsMatchUserGroupQualifiers,
    async (req, res) => {
      const { dryRun, surveyId, sourceRecordUuid, targetRecordUuid } = Request.getParams(req)
      const user = Request.getUser(req)

      const { record, nodesCreated, nodesUpdated } = await RecordService.mergeRecords({
        user,
        surveyId,
        sourceRecordUuid,
        targetRecordUuid,
        dryRun,
      })
      res.json({ record, nodesCreated, nodesUpdated })
    }
  )

  // ==== DELETE
  app.delete(
    '/survey/:surveyId/record/:recordUuid',
    requireRecordEditPermission,
    requireRecordMatchesUserGroupQualifiers,
    async (req, res) => {
      const { surveyId, recordUuid } = Request.getParams(req)
      const user = Request.getUser(req)
      const socketId = Request.getSocketId(req)

      await RecordService.deleteRecord({ socketId, user, surveyId, recordUuid })

      sendOk(res)
    }
  )

  app.delete(
    '/survey/:surveyId/records',
    requireRecordsEditPermission,
    requireRecordsMatchUserGroupQualifiers,
    async (req, res) => {
      const { surveyId } = Requests.getParams(req)
      // request param: an array of record UUIDs
      const recordUuids = Requests.getArrayParam('recordUuids')(req) as string[]
      const user = Requests.getUser(req)
      const socketId = Requests.getSocketId(req)

      await RecordService.deleteRecords({ socketId, user, surveyId, recordUuids })

      sendOk(res)
    }
  )

  app.delete(
    '/survey/:surveyId/record/:recordUuid/nodes',
    requireRecordEditPermission,
    requireRecordMatchesUserGroupQualifiers,
    async (req, res) => {
      const {
        surveyId,
        cycle,
        draft,
        recordUuid,
        nodeDefUuid,
        nodeUuids,
        timezoneOffset,
        lang,
        clearNonApplicableValuesConfirmed,
      } = Request.getParams(req)
      const user = Request.getUser(req)
      const socketId = Request.getSocketId(req)
      const nodeUuidList = (Array.isArray(nodeUuids) ? nodeUuids : []) as string[]

      const result = await RecordService.deleteNodes({
        socketId,
        user,
        surveyId,
        cycle,
        draft,
        recordUuid,
        nodeDefUuid,
        nodeUuids: nodeUuidList,
        timezoneOffset,
        lang,
        clearNonApplicableValuesConfirmed,
      })

      if (result?.confirmationRequired) {
        res.json({ status: 'ok', confirmationRequired: true })
        return
      }

      sendOk(res)
    }
  )

  app.delete(
    '/survey/:surveyId/record/:recordUuid/node/:nodeUuid',
    requireRecordEditPermission,
    requireNodeUuidBelongsToRecord,
    requireRecordMatchesUserGroupQualifiers,
    async (req, res) => {
      const { surveyId, cycle, draft, recordUuid, nodeUuid, timezoneOffset, lang, clearNonApplicableValuesConfirmed } =
        Request.getParams(req)
      const user = Request.getUser(req)
      const socketId = Request.getSocketId(req)

      await RecordService.deleteNode({
        socketId,
        user,
        surveyId,
        cycle,
        draft,
        recordUuid,
        nodeUuid,
        timezoneOffset,
        lang,
        clearNonApplicableValuesConfirmed,
      })

      sendOk(res)
    }
  )
}
