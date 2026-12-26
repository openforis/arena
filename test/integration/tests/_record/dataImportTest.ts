import * as AuthGroup from '@core/auth/authGroup'
import * as Survey from '@core/survey/survey'
import { uuidv4 } from '@core/uuid'
import * as DataImportService from '@server/modules/dataImport/service/dataImportService'
import DataImportValidationJob from '@server/modules/dataImport/service/dataImportValidationJob'
import UnauthorizedError from '@server/utils/unauthorizedError'
import {
  buildClusterPlotSurvey as _buildSurvey,
  clusterIdName,
  clusterName,
  expectImportJobSucceeded as _expectJobSucceeded,
  fetchClusterPlotRecordsSummaries as _fetchRecordsSummaries,
  plotIdName,
  plotName,
  plotSizeName,
  plotsCountName,
  runClusterPlotImport as _runImport,
} from './clusterPlotImportHelpers'

type FlatDataImportParams = Parameters<typeof DataImportService.startFlatDataImportJob>[0]
type CollectDataImportParams = Parameters<typeof DataImportService.startCollectDataImportJob>[0]

export const dataImportTest = async ({ user, fileFormat }) => {
  const survey = await _buildSurvey({ user })

  // 1. insert new records (root entity)
  const insertRecordsJob = await _runImport({
    user,
    survey,
    fileFormat,
    entityName: clusterName,
    rows: [[clusterIdName], [1], [2]],
    insertNewRecords: true,
  })
  _expectJobSucceeded(insertRecordsJob)
  expect(insertRecordsJob.result.insertedRecords).toBe(2)
  expect((await _fetchRecordsSummaries({ survey })).map((r) => r.clusterId)).toEqual([1, 2])

  // 2. insert missing plots (nested entity) and check that dependent (calculated) attributes are updated
  const insertPlotsJob = await _runImport({
    user,
    survey,
    fileFormat,
    entityName: plotName,
    rows: [
      [clusterIdName, plotIdName, plotSizeName],
      [1, 1, 10],
      [1, 2, 20],
      [2, 1, 30],
    ],
    insertMissingNodes: true,
  })
  _expectJobSucceeded(insertPlotsJob)

  const recordsAfterInsert = await _fetchRecordsSummaries({ survey })
  expect(recordsAfterInsert).toEqual([
    {
      clusterId: 1,
      plotsCount: 2,
      plots: { 1: { size: 10, sizeDouble: 20 }, 2: { size: 20, sizeDouble: 40 } },
    },
    { clusterId: 2, plotsCount: 1, plots: { 1: { size: 30, sizeDouble: 60 } } },
  ])

  // 3. update existing plots: modified values are stored and dependent attributes are updated; other plots are untouched
  const updatePlotsJob = await _runImport({
    user,
    survey,
    fileFormat,
    entityName: plotName,
    rows: [
      [clusterIdName, plotIdName, plotSizeName],
      [1, 2, 25],
    ],
  })
  _expectJobSucceeded(updatePlotsJob)
  expect(updatePlotsJob.result.updatedRecords).toBe(1)

  const recordsAfterUpdate = await _fetchRecordsSummaries({ survey })
  expect(recordsAfterUpdate[0].plots).toEqual({ 1: { size: 10, sizeDouble: 20 }, 2: { size: 25, sizeDouble: 50 } })
  expect(recordsAfterUpdate[1]).toEqual(recordsAfterInsert[1])

  return survey
}

export const dataImportInvalidValueTest = async ({ user, fileFormat }) => {
  const survey = await _buildSurvey({ user })
  await _runImport({
    user,
    survey,
    fileFormat,
    entityName: clusterName,
    rows: [[clusterIdName], [1]],
    insertNewRecords: true,
  })

  // a row with an invalid value makes the whole import fail and nothing is persisted
  const job = await _runImport({
    user,
    survey,
    fileFormat,
    entityName: plotName,
    rows: [
      [clusterIdName, plotIdName, plotSizeName],
      [1, 1, 10],
      [1, 2, 'not_a_number'],
    ],
    insertMissingNodes: true,
  })
  expect(job.status).toBe('failed')
  expect(Object.keys(job.errors).length).toBeGreaterThan(0)
  expect((await _fetchRecordsSummaries({ survey }))[0].plots).toEqual({})
}

export const dataImportInvalidKeyTest = async ({ user, fileFormat }) => {
  const survey = await _buildSurvey({ user })
  _expectJobSucceeded(await _insertClusters({ user, survey, fileFormat }))

  // every invalid value of the row is reported, without a misleading "key value not specified" error
  const job = await _runImport({
    user,
    survey,
    fileFormat,
    entityName: plotName,
    rows: [
      [clusterIdName, plotIdName, plotSizeName],
      [1, 'invalid_id', 'invalid_size'],
      [1, 1, 10],
    ],
    insertMissingNodes: true,
    dryRun: true,
    JobClass: DataImportValidationJob,
  })
  expect(Object.keys(job.errors)).toEqual(['2'])
  const [{ error }] = Object.values<any>(job.errors)
  expect(error.errors.map(({ key, params }) => [key, params.value])).toEqual([
    ['validationErrors:dataImport.invalidNumber', 'invalid_id'],
    ['validationErrors:dataImport.invalidNumber', 'invalid_size'],
  ])
}

export const dataImportEntityNotFoundTest = async ({ user, fileFormat }) => {
  const survey = await _buildSurvey({ user })
  await _runImport({
    user,
    survey,
    fileFormat,
    entityName: clusterName,
    rows: [[clusterIdName], [1]],
    insertNewRecords: true,
  })

  // insertMissingNodes not specified: importing values into a not existing plot is an error
  const job = await _runImport({
    user,
    survey,
    fileFormat,
    entityName: plotName,
    rows: [
      [clusterIdName, plotIdName, plotSizeName],
      [1, 1, 10],
    ],
  })
  expect(job.status).toBe('failed')
  expect((await _fetchRecordsSummaries({ survey }))[0].plots).toEqual({})
}

export const dataImportRecordNotFoundTest = async ({ user, fileFormat }) => {
  const survey = await _buildSurvey({ user })

  const job = await _runImport({
    user,
    survey,
    fileFormat,
    entityName: plotName,
    rows: [
      [clusterIdName, plotIdName, plotSizeName],
      [99, 1, 10],
    ],
    insertMissingNodes: true,
  })
  expect(job.status).toBe('failed')
  expect(await _fetchRecordsSummaries({ survey })).toEqual([])
}

export const dataImportDryRunTest = async ({ user, fileFormat }) => {
  const survey = await _buildSurvey({ user })
  await _runImport({
    user,
    survey,
    fileFormat,
    entityName: clusterName,
    rows: [[clusterIdName], [1]],
    insertNewRecords: true,
  })

  const job = await _runImport({
    user,
    survey,
    fileFormat,
    entityName: plotName,
    rows: [
      [clusterIdName, plotIdName, plotSizeName],
      [1, 1, 10],
    ],
    insertMissingNodes: true,
    dryRun: true,
    JobClass: DataImportValidationJob,
  })
  _expectJobSucceeded(job)
  // validation only: nothing has been persisted
  expect((await _fetchRecordsSummaries({ survey }))[0].plots).toEqual({})
}

export const dataImportDryRunMissingKeyColumnTest = async ({ user, fileFormat }) => {
  const survey = await _buildSurvey({ user })

  // cluster_id (root entity key) column is missing
  const job = await _runImport({
    user,
    survey,
    fileFormat,
    entityName: clusterName,
    rows: [[plotsCountName], [1]],
    insertNewRecords: true,
    dryRun: true,
    JobClass: DataImportValidationJob,
  })
  const errors = Object.values(job.errors)
  expect(errors.length).toBeGreaterThan(0)
  expect(JSON.stringify(errors)).toContain('validationErrors:dataImport.missingRequiredHeaders')
}

// same user with the data editor role only (records step 1, own records); another user if otherUser is true
const _toDataEditor = ({ user, survey, otherUser = false }) => {
  const dataEditorGroup = Survey.getAuthGroupByName(AuthGroup.groupNames.dataEditor)(Survey.getSurveyInfo(survey))
  return { ...user, ...(otherUser ? { uuid: uuidv4() } : {}), authGroups: [dataEditorGroup] }
}

const _insertClusters = ({ user, survey, fileFormat }) =>
  _runImport({
    user,
    survey,
    fileFormat,
    entityName: clusterName,
    rows: [[clusterIdName], [1], [2]],
    insertNewRecords: true,
  })

export const dataImportRecordOfAnotherUserTest = async ({ user, fileFormat }) => {
  const survey = await _buildSurvey({ user })
  _expectJobSucceeded(await _insertClusters({ user, survey, fileFormat }))

  const plotRows = [
    [clusterIdName, plotIdName, plotSizeName],
    [1, 1, 10],
  ]
  // records owned by another user cannot be updated by a data editor
  const otherUserJob = await _runImport({
    user: _toDataEditor({ user, survey, otherUser: true }),
    survey,
    fileFormat,
    entityName: plotName,
    rows: plotRows,
    insertMissingNodes: true,
  })
  expect(otherUserJob.status).toBe('failed')
  expect(JSON.stringify(otherUserJob.errors)).toContain('validationErrors:dataImport.recordNotEditable')
  expect((await _fetchRecordsSummaries({ survey }))[0].plots).toEqual({})

  // own records can be updated
  const ownerJob = await _runImport({
    user: _toDataEditor({ user, survey }),
    survey,
    fileFormat,
    entityName: plotName,
    rows: plotRows,
    insertMissingNodes: true,
  })
  _expectJobSucceeded(ownerJob)
  expect((await _fetchRecordsSummaries({ survey }))[0].plots).toEqual({ 1: { size: 10, sizeDouble: 20 } })
}

export const dataImportRestrictedOptionsTest = async ({ user }) => {
  const survey = await _buildSurvey({ user })
  const surveyId = Survey.getId(survey)
  const dataEditor = _toDataEditor({ user, survey })

  // options offered by the UI only to system admins (flat data import) or survey admins (Collect import)
  expect(() => DataImportService.checkFlatDataImportOptions({ user: dataEditor, includeFiles: true })).toThrow(
    UnauthorizedError
  )
  expect(() =>
    DataImportService.checkFlatDataImportOptions({ user: dataEditor, deleteExistingEntities: true })
  ).toThrow(UnauthorizedError)
  expect(() =>
    // rejected before the import parameters are read
    DataImportService.startFlatDataImportJob({
      user: dataEditor,
      surveyId,
      deleteExistingEntities: true,
    } as FlatDataImportParams)
  ).toThrow(UnauthorizedError)
  await expect(
    DataImportService.startCollectDataImportJob({
      user: dataEditor,
      surveyId,
      deleteAllRecords: true,
    } as CollectDataImportParams)
  ).rejects.toThrow(UnauthorizedError)

  expect(() => DataImportService.checkFlatDataImportOptions({ user: dataEditor })).not.toThrow()
  expect(() =>
    DataImportService.checkFlatDataImportOptions({ user, includeFiles: true, deleteExistingEntities: true })
  ).not.toThrow()
}

export const dataImportDeleteExistingEntitiesTest = async ({ user, fileFormat }) => {
  const survey = await _buildSurvey({ user })
  _expectJobSucceeded(await _insertClusters({ user, survey, fileFormat }))
  _expectJobSucceeded(
    await _runImport({
      user,
      survey,
      fileFormat,
      entityName: plotName,
      rows: [
        [clusterIdName, plotIdName, plotSizeName],
        [1, 1, 10],
        [1, 2, 20],
        [2, 1, 30],
      ],
      insertMissingNodes: true,
    })
  )

  // system admin: the plots not in the file are deleted in all the records
  const job = await _runImport({
    user,
    survey,
    fileFormat,
    entityName: plotName,
    rows: [
      [clusterIdName, plotIdName, plotSizeName],
      [1, 1, 15],
    ],
    deleteExistingEntities: true,
  })
  _expectJobSucceeded(job)
  expect(job.result.entitiesDeleted).toBe(2)

  const records = await _fetchRecordsSummaries({ survey })
  expect(records[0].plots).toEqual({ 1: { size: 15, sizeDouble: 30 } })
  expect(records[1].plots).toEqual({})
}
