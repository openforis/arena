import axios, { type AxiosProgressEvent } from 'axios'

import { ArenaUuid, FileProcessor } from '@openforis/arena-core'

import { Query } from '@common/model/query'
import * as Node from '@core/record/node'
import { Chunks } from '@webapp/utils/chunks'
import { objectToFormData } from '../utils/apiUtils'

type AxiosProgressHandler = (progressEvent: AxiosProgressEvent) => void

// ==== RECORD
export const createRecordFromSamplingPointDataItem = async ({ surveyId, itemUuid }) => {
  const { data: recordUuid } = await axios.post(`/api/survey/${surveyId}/record/fromspditem`, { itemUuid })
  return recordUuid
}
export const fetchRecordsCountByStep = async ({ surveyId, cycle }) => {
  const { data: countsByStep } = await axios.get(`/api/survey/${surveyId}/records/count/by-step`, { params: { cycle } })
  return countsByStep
}
export const fetchRecordsSummary = async ({ surveyId, cycle, recordUuid = null, search = null }) => {
  const {
    data: { list },
  } = await axios.get(`/api/survey/${surveyId}/records/summary`, {
    params: { cycle, recordUuid, search },
  })
  return list
}
export const fetchRecordSummary = async ({ surveyId, cycle, recordUuid }) => {
  const list = await fetchRecordsSummary({ surveyId, cycle, recordUuid })
  return list?.[0]
}
export const fetchRecordAndNodes = async ({ surveyId, recordUuid, errorHandledLocally = false }) => {
  const { data: record } = await axios.get(`/api/survey/${surveyId}/record`, {
    params: { recordUuid },
    ...(errorHandledLocally ? { errorHandledLocally } : {}),
  })
  return record
}
export {
  getRecordPrintableExportUrl,
  PrintableExportFormats,
  PrintableExportScopes,
  PrintOrientations,
} from './recordPrintableExportUrl'

// ==== RECORD FILE
export const getRecordNodeFileUrl = ({ surveyId, node }) =>
  `/api/survey/${surveyId}/record/${Node.getRecordUuid(node)}/nodes/${Node.getUuid(node)}/file`

// the file uuid makes the URL unique for each file of the node: the browser can cache it
export const getRecordNodeFileThumbnailUrl = ({ surveyId, node }) =>
  `${getRecordNodeFileUrl({ surveyId, node })}-thumbnail?fileUuid=${Node.getFileUuid(node)}`

export const fetchRecordsNodeFileExifInfo = async ({ surveyId, node }) => {
  const { data: info } = await axios.get(`${getRecordNodeFileUrl({ surveyId, node })}-exif`)
  return info
}

export const deleteRecordTableNodes = ({
  surveyId,
  recordUuid,
  nodeDefUuid,
  nodeUuids,
  cycle,
  draft,
  timezoneOffset,
  lang,
  clearNonApplicableValuesConfirmed = false,
}: {
  surveyId: number
  recordUuid: ArenaUuid
  nodeDefUuid: ArenaUuid
  nodeUuids: ArenaUuid[]
  cycle: string
  draft: boolean
  timezoneOffset: number
  lang: string
  clearNonApplicableValuesConfirmed?: boolean
}) =>
  axios
    .delete(`/api/survey/${surveyId}/record/${recordUuid}/nodes`, {
      data: {
        nodeDefUuid,
        nodeUuids,
        cycle,
        draft,
        timezoneOffset,
        lang,
        ...(clearNonApplicableValuesConfirmed ? { clearNonApplicableValuesConfirmed } : {}),
      },
    })
    .then((response) => response.data)

// ==== DATA IMPORT
export const startCollectRecordsImportJob = async ({
  surveyId,
  file,
  deleteAllRecords,
  cycle,
  onUploadProgress,
  forceImport = false,
}: {
  surveyId: number
  file: File
  deleteAllRecords: boolean
  cycle: string
  onUploadProgress?: AxiosProgressHandler
  forceImport?: boolean
}) => {
  const formData = objectToFormData({ file, deleteAllRecords, cycle, forceImport })

  const { data } = await axios.post(`/api/survey/${surveyId}/data-import/collect`, formData, { onUploadProgress })
  const { job } = data
  return job
}

export const startOdkDataImportJob = async ({
  surveyId,
  file,
  cycle,
  onUploadProgress,
}: {
  surveyId: number
  file: File
  cycle: string
  onUploadProgress?: AxiosProgressHandler
}) => {
  const formData = objectToFormData({ file, cycle })

  const { data } = await axios.post(`/api/odk-import/survey/${surveyId}`, formData, { onUploadProgress })
  const { job } = data
  return job
}

export const startDataImportFromCsvJob = ({
  surveyId,
  cycle,
  nodeDefUuid,
  file,
  fileId,
  startFromChunk = 1,
  fileFormat,
  dryRun = false,
  insertNewRecords = false,
  insertMissingNodes = false,
  updateRecordsInAnalysis = false,
  includeFiles = false,
  deleteExistingEntities = false,
  abortOnErrors = true,
  recordUuid,
  parentNodeUuid,
  onUploadProgress,
}) => {
  let fileProcessor = null
  const promise = new Promise((resolve, reject) => {
    fileProcessor = new FileProcessor({
      file,
      chunkProcessor: async ({ chunk, content, totalChunks, totalFileSize }) => {
        const formData = objectToFormData({
          cycle,
          nodeDefUuid,
          fileId,
          file: content,
          chunk,
          totalChunks,
          totalFileSize,
          fileFormat,
          dryRun,
          insertNewRecords,
          insertMissingNodes,
          updateRecordsInAnalysis,
          includeFiles,
          deleteExistingEntities,
          abortOnErrors,
          ...(recordUuid ? { recordUuid } : {}),
          ...(parentNodeUuid ? { parentNodeUuid } : {}),
        })
        const { data } = await axios.post(`/api/survey/${surveyId}/data-import/flat-data`, formData, {
          onUploadProgress: Chunks.onUploadProgress({ totalChunks, chunk, onUploadProgress }),
        })
        return data
      },
      onComplete: (data) => {
        resolve(data.job)
      },
      onError: (error) => {
        reject(error)
      },
    })
    fileProcessor.start(startFromChunk)
  })
  return { promise, processor: fileProcessor }
}

export const startDataImportFromArenaJob = ({
  surveyId,
  conflictResolutionStrategy,
  file,
  fileId,
  chunkSize,
  onUploadProgress,
  dryRun = false,
  skipMissingFiles = false,
  startFromChunk = 1,
  reuseUploadedFile = false,
  selectedRecordsUuids = undefined,
}: {
  surveyId: number
  conflictResolutionStrategy: string
  file?: File
  fileId?: string
  chunkSize?: number
  onUploadProgress?: (progress: unknown) => void
  dryRun?: boolean
  skipMissingFiles?: boolean
  startFromChunk?: number
  reuseUploadedFile?: boolean
  selectedRecordsUuids?: ArenaUuid[]
}) => {
  const commonParameters = {
    fileId,
    dryRun,
    conflictResolutionStrategy,
    skipMissingFiles,
  }
  if (reuseUploadedFile) {
    // confirming an import after previewing it: the file was already uploaded and kept server-side
    const promise = axios
      .post(`/api/mobile/survey/${surveyId}`, {
        ...commonParameters,
        reuseUploadedFile: true,
        selectedRecordsUuids,
      })
      .then(({ data }) => data.job)
    return { promise }
  }
  if (chunkSize > 0) {
    let fileProcessor = null
    const promise = new Promise((resolve, reject) => {
      fileProcessor = new FileProcessor({
        file,
        chunkSize,
        chunkProcessor: async ({ chunk, totalChunks, content, totalFileSize }) => {
          const formData = objectToFormData({
            ...commonParameters,
            file: content,
            chunk,
            totalChunks,
            totalFileSize,
          })
          const { data } = await axios.post(`/api/mobile/survey/${surveyId}`, formData, {
            onUploadProgress: Chunks.onUploadProgress({ totalChunks, chunk, onUploadProgress }),
          })
          return data
        },
        onComplete: (data) => {
          resolve(data.job)
        },
        onError: (error) => {
          reject(error)
        },
      })
      fileProcessor.start(startFromChunk)
    })
    return { promise, processor: fileProcessor }
  } else {
    const formData = objectToFormData({ ...commonParameters, file })
    const promise = axios.post(`/api/mobile/survey/${surveyId}`, formData, { onUploadProgress })
    return { promise }
  }
}

export const startArenaImportSummaryJob = ({
  surveyId,
  conflictResolutionStrategy,
  file,
  fileId,
  chunkSize,
  onUploadProgress,
  startFromChunk = 1,
}) => {
  const commonParameters = { fileId, conflictResolutionStrategy }
  if (chunkSize > 0) {
    let fileProcessor = null
    const promise = new Promise((resolve, reject) => {
      fileProcessor = new FileProcessor({
        file,
        chunkSize,
        chunkProcessor: async ({ chunk, totalChunks, content, totalFileSize }) => {
          const formData = objectToFormData({
            ...commonParameters,
            file: content,
            chunk,
            totalChunks,
            totalFileSize,
          })
          const { data } = await axios.post(`/api/mobile/survey/${surveyId}/import-summary`, formData, {
            onUploadProgress: Chunks.onUploadProgress({ totalChunks, chunk, onUploadProgress }),
          })
          return data
        },
        onComplete: (data) => {
          resolve(data.job)
        },
        onError: (error) => {
          reject(error)
        },
      })
      fileProcessor.start(startFromChunk)
    })
    return { promise, processor: fileProcessor }
  } else {
    const formData = objectToFormData({ ...commonParameters, file })
    const promise = axios
      .post(`/api/mobile/survey/${surveyId}/import-summary`, formData, { onUploadProgress })
      .then(({ data }) => data.job)
    return { promise }
  }
}

export const cancelArenaImportSummary = async ({ surveyId, fileId }) => {
  await axios.delete(`/api/mobile/survey/${surveyId}/import-summary/${fileId}`)
}

export const getDataImportFromCsvTemplateUrl = ({ surveyId }) =>
  `/api/survey/${surveyId}/data-import/flat-data/template`

export const getDataImportFromCsvTemplatesUrl = ({ surveyId }) =>
  `/api/survey/${surveyId}/data-import/flat-data/templates`

export const getTableImportTemplateUrl = ({ surveyId, cycle, nodeDefUuid, fileFormat, recordUuid, parentNodeUuid }) =>
  `/api/survey/${surveyId}/data-import/flat-data/table-template?cycle=${cycle}&nodeDefUuid=${nodeDefUuid}&fileFormat=${fileFormat}&recordUuid=${recordUuid}&parentNodeUuid=${parentNodeUuid}`

// ==== DATA EXPORT
export const startExportDataJob = async ({ surveyId, cycle, recordUuids, search, options }) => {
  const { data } = await axios.post(`/api/survey/${surveyId}/data-export`, {
    cycle,
    recordUuids,
    search,
    options,
  })
  const { job } = data
  return job
}

export const startExportDataMatrixJob = async ({ surveyId, cycle, options }) => {
  const { data } = await axios.post(`/api/survey/${surveyId}/data-matrix-export`, { cycle, options })
  const { job } = data
  return job
}

export const startExportDataSummaryJob = async ({ surveyId, cycle, lang, options }) => {
  const { data } = await axios.post(`/api/survey/${surveyId}/data-summary-export`, { cycle, lang, options })
  const { job } = data
  return job
}

export const downloadExportedDataSummaryUrl = ({ surveyId, cycle, exportUuid }) => {
  const params = new URLSearchParams({ cycle })
  return `/api/survey/${surveyId}/data-summary-export/${exportUuid}?${params.toString()}`
}

export const exportDataQueryToTempFile = async ({ surveyId, cycle, query, options }) => {
  const entityDefUuid = Query.getEntityDefUuid(query)
  const {
    data: { downloadToken },
  } = await axios.post(`/api/surveyRdb/${surveyId}/${entityDefUuid}/export/start`, {
    cycle,
    query,
    options,
  })
  return { downloadToken }
}

export const downloadDataQueryExport = ({ surveyId, cycle, entityDefUuid, fileFormat, downloadToken }) => {
  const params = new URLSearchParams({ cycle, fileFormat, downloadToken }).toString()
  window.open(`/api/surveyRdb/${surveyId}/${entityDefUuid}/export/download?${params}`, 'data-query-export')
}

// ==== UPDATE
export const updateRecordsStep = async ({ surveyId, cycle, stepFrom, stepTo, recordUuids }) => {
  const {
    data: { count },
  } = await axios.post(`/api/survey/${surveyId}/records/step`, { cycle, stepFrom, stepTo, recordUuids })
  return { count }
}

export const updateRecordOwner = async ({ surveyId, recordUuid, ownerUuid }) => {
  const { data } = await axios.post(`/api/survey/${surveyId}/record/${recordUuid}/owner`, { ownerUuid })
  return data
}

// ==== RECORDS CLONE
export const startRecordsCloneJob = async ({ surveyId, cycleFrom, cycleTo, recordsUuids }) => {
  const {
    data: { job },
  } = await axios.post(`/api/survey/${surveyId}/records/clone`, { surveyId, cycleFrom, cycleTo, recordsUuids })
  return job
}

// SELECTED RECORDS EXPORT (ARENA FORMAT)
export const startSelectedRecordsExportJob = async ({ surveyId, recordUuids }) => {
  const {
    data: { job },
  } = await axios.post(`/api/survey/${surveyId}/records/export-selected`, { recordUuids })
  return job
}

// RECORDS VALIDAATION
export const startRecordsValidationJob = async ({ surveyId }) => {
  const {
    data: { job },
  } = await axios.post(`/api/survey/${surveyId}/records/validate`, { surveyId })
  return job
}

// ==== RECORDS MERGE
export const mergeRecords = async ({ surveyId, sourceRecordUuid, targetRecordUuid, preview = false }) => {
  const uri = `/api/survey/${surveyId}/records/merge`
  const {
    data: { record, nodesCreated, nodesUpdated },
  } = await axios.post(uri, { dryRun: preview, surveyId, sourceRecordUuid, targetRecordUuid })
  return { record, nodesCreated, nodesUpdated }
}

// ==== Validation Report
export const startValidationReportGeneration = async ({
  surveyId,
  cycle,
  recordUuid,
  lang,
  query,
  attributeDefUuids,
  messageTypeKeys,
}: {
  surveyId: number
  cycle?: string
  recordUuid?: ArenaUuid
  lang?: string
  query?: unknown
  attributeDefUuids?: ArenaUuid[]
  messageTypeKeys?: string[]
}) => {
  const { data } = await axios.post(`/api/survey/${surveyId}/validationReport/start-export`, {
    cycle,
    recordUuid,
    lang,
    query,
    attributeDefUuids,
    messageTypeKeys,
  })
  return data
}

export const getValidationReportDownloadUrl = ({ surveyId, tempFileName }) =>
  `${window.location.origin}/api/survey/${surveyId}/validationReport/download?${new URLSearchParams({ tempFileName })}`
