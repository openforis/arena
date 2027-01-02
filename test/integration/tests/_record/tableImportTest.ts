import { PassThrough } from 'node:stream'
import { finished } from 'node:stream/promises'

import type { ArenaUuid } from '@openforis/arena-core'

import * as Node from '@core/record/node'
import * as Record from '@core/record/record'
import * as NodeDef from '@core/survey/nodeDef'
import * as Survey from '@core/survey/survey'
import SystemError from '@core/systemError'
import { DataImportTemplateService } from '@server/modules/dataImport/service/dataImportTemplateService'
import DataImportValidationJob from '@server/modules/dataImport/service/dataImportValidationJob'
import * as RecordManager from '@server/modules/record/manager/recordManager'
import * as RecordService from '@server/modules/record/service/recordService'
import { assertTableRowNodeUuidsInRecord } from '@server/modules/record/service/recordTableRowNodes'
import { readHeadersAndRows } from '../../../utils/flatDataImportTestUtils'
import * as RB from '../../../utils/recordBuilder'
import * as SB from '../../../utils/surveyBuilder'

import {
  buildClusterPlotSurvey as _buildSurvey,
  clusterIdName,
  clusterName,
  expectImportJobSucceeded as _expectJobSucceeded,
  fetchClusterPlotRecordsSummaries as _fetchRecordsSummaries,
  getChildValue as _getChildValue,
  plotIdName,
  plotName,
  plotSizeName,
  runClusterPlotImport as _runImport,
} from './clusterPlotImportHelpers'

export const tableImportTemplateOmitsAncestorKeysTest = async ({ user, fileFormat }) => {
  const survey = await _buildSurvey({ user })
  const surveyId = Survey.getId(survey)
  const plotDef = Survey.getNodeDefByName(plotName)(survey)
  const outputStream = new PassThrough()
  const chunks: Buffer[] = []
  outputStream.on('data', (chunk) => chunks.push(chunk))
  const res = Object.assign(outputStream, {
    set: () => res,
    setHeader: () => res,
    getHeader: () => undefined,
  })
  await DataImportTemplateService.exportDataImportTemplate({
    surveyId,
    cycle: Survey.cycleOneKey,
    nodeDefUuid: NodeDef.getUuid(plotDef),
    includeFiles: false,
    fileFormat,
    omitAncestorKeys: true,
    res: res as never,
  })
  await finished(outputStream)
  const { headers } = await readHeadersAndRows({
    stream: PassThrough.from(Buffer.concat(chunks)),
    fileFormat,
  })
  expect(headers).toEqual([plotIdName, plotSizeName])
  expect(headers).not.toContain(clusterIdName)
}

export const tableImportScopedToOpenRecordTest = async ({ user, fileFormat }) => {
  const survey = await _buildSurvey({ user })

  _expectJobSucceeded(
    await _runImport({
      user,
      survey,
      fileFormat,
      entityName: clusterName,
      rows: [[clusterIdName], [1]],
      insertNewRecords: true,
    })
  )
  _expectJobSucceeded(
    await _runImport({
      user,
      survey,
      fileFormat,
      rows: [
        [clusterIdName, plotIdName, plotSizeName],
        [1, 1, 10],
      ],
      insertMissingNodes: true,
    })
  )

  const surveyId = Survey.getId(survey)
  const records = await Promise.all(
    (await RecordManager.fetchRecordsSummaryBySurveyId({ surveyId, cycle: Survey.cycleOneKey, offset: 0, limit: null }))
      .list
  )
  const recordSummary = records[0]
  const recordUuid = Record.getUuid(recordSummary)
  const record = await RecordManager.fetchRecordAndNodesByUuid({ surveyId, recordUuid })
  const clusterNodeUuid = Node.getUuid(Record.getRootNode(record))

  const tableImportParams = {
    user,
    survey,
    fileFormat,
    recordUuid,
    parentNodeUuid: clusterNodeUuid,
    insertMissingNodes: true,
    rows: [
      ['plot_id', 'plot_size'],
      [1, 99],
      [2, 10],
    ],
  }

  const jobDryRun = await _runImport({
    ...tableImportParams,
    dryRun: true,
    JobClass: DataImportValidationJob,
  })
  _expectJobSucceeded(jobDryRun)
  expect(jobDryRun.result.entitiesCreated).toBe(1)
  expect(jobDryRun.result.addedRows).toBe(1)
  expect(jobDryRun.result.updatedRows).toBe(1)
  expect(jobDryRun.result.skippedRows).toBe(0)

  const recordAfterDryRun = await RecordManager.fetchRecordAndNodesByUuid({ surveyId, recordUuid })
  const plotDef = Survey.getNodeDefByName(plotName)(survey)
  expect(
    Record.getNodeChildrenByDefUuid(Record.getRootNode(recordAfterDryRun), NodeDef.getUuid(plotDef))(recordAfterDryRun)
      .length
  ).toBe(1)

  _expectJobSucceeded(
    await _runImport({
      ...tableImportParams,
      rows: [
        ['plot_id', 'plot_size'],
        [1, 99],
        [2, 10],
      ],
    })
  )

  expect((await _fetchRecordsSummaries({ survey }))[0].plots).toEqual({
    1: { size: 99, sizeDouble: 198 },
    2: { size: 10, sizeDouble: 20 },
  })
}

export const tableImportBatchDeleteSelectedRowsTest = async ({ user, fileFormat }) => {
  const survey = await _buildSurvey({ user })
  const surveyId = Survey.getId(survey)
  const plotDef = Survey.getNodeDefByName(plotName)(survey)
  const plotDefUuid = NodeDef.getUuid(plotDef)

  _expectJobSucceeded(
    await _runImport({
      user,
      survey,
      fileFormat,
      entityName: clusterName,
      rows: [[clusterIdName], [1], [2]],
      insertNewRecords: true,
    })
  )
  _expectJobSucceeded(
    await _runImport({
      user,
      survey,
      fileFormat,
      rows: [
        [clusterIdName, plotIdName, plotSizeName],
        [1, 1, 10],
        [1, 2, 20],
      ],
      insertMissingNodes: true,
    })
  )

  _expectJobSucceeded(
    await _runImport({
      user,
      survey,
      fileFormat,
      rows: [
        [clusterIdName, plotIdName, plotSizeName],
        [2, 1, 30],
      ],
      insertMissingNodes: true,
    })
  )

  const records = await _fetchRecordsSummaries({ survey })
  const cluster1 = records.find(({ clusterId }) => clusterId === 1)
  expect(cluster1?.plots).toEqual({
    1: { size: 10, sizeDouble: 20 },
    2: { size: 20, sizeDouble: 40 },
  })
  const cluster2 = records.find(({ clusterId }) => clusterId === 2)
  expect(cluster2?.plots).toEqual({ 1: { size: 30, sizeDouble: 60 } })

  const recordSummaries = (
    await RecordManager.fetchRecordsSummaryBySurveyId({ surveyId, cycle: Survey.cycleOneKey, offset: 0, limit: null })
  ).list
  let record1Uuid: ArenaUuid | undefined
  let record2Uuid: ArenaUuid | undefined
  for (const summary of recordSummaries) {
    const recordUuid = Record.getUuid(summary)
    const record = await RecordManager.fetchRecordAndNodesByUuid({ surveyId, recordUuid })
    const clusterId = Number(
      _getChildValue({ survey, record, parentNode: Record.getRootNode(record), childName: clusterIdName })
    )
    if (clusterId === 1) record1Uuid = recordUuid
    if (clusterId === 2) record2Uuid = recordUuid
  }
  if (!record1Uuid || !record2Uuid) {
    throw new Error('Expected two cluster records')
  }
  const record1 = await RecordManager.fetchRecordAndNodesByUuid({ surveyId, recordUuid: record1Uuid })
  const record2 = await RecordManager.fetchRecordAndNodesByUuid({ surveyId, recordUuid: record2Uuid })
  const plot1Record1 = Record.getNodeChildrenByDefUuid(
    Record.getRootNode(record1),
    plotDefUuid
  )(record1).find((plot) => _getChildValue({ survey, record: record1, parentNode: plot, childName: plotIdName }) === 1)
  const plot1Record2 = Record.getNodeChildrenByDefUuid(Record.getRootNode(record2), plotDefUuid)(record2)[0]
  if (!plot1Record1 || !plot1Record2) {
    throw new Error('Expected plot rows in both cluster records')
  }

  // deleteNodes dispatches through the records-update worker, which these in-process tests do not start.
  const selectedNodeUuid = Node.getUuid(plot1Record1)
  await assertTableRowNodeUuidsInRecord({
    surveyId,
    recordUuid: record1Uuid,
    nodeDefUuid: plotDefUuid,
    nodeUuids: [selectedNodeUuid],
  })
  await RecordManager.deleteNode({
    user,
    survey,
    record: record1,
    nodeUuid: selectedNodeUuid,
  })

  const plotsAfter = (await _fetchRecordsSummaries({ survey })).find(({ clusterId }) => clusterId === 1)?.plots
  expect(plotsAfter).toEqual({ 2: { size: 20, sizeDouble: 40 } })

  await expect(
    RecordService.deleteNodes({
      socketId: '',
      user,
      surveyId,
      cycle: Survey.cycleOneKey,
      draft: false,
      recordUuid: record1Uuid,
      nodeDefUuid: plotDefUuid,
      nodeUuids: [Node.getUuid(plot1Record2)],
      timezoneOffset: 0,
      lang: 'en',
    })
  ).rejects.toBeInstanceOf(SystemError)
}

const _openImportedPlotTable = async ({ user, fileFormat }) => {
  const survey = await _buildSurvey({ user })
  const surveyId = Survey.getId(survey)

  _expectJobSucceeded(
    await _runImport({
      user,
      survey,
      fileFormat,
      entityName: clusterName,
      rows: [[clusterIdName], [1]],
      insertNewRecords: true,
    })
  )
  _expectJobSucceeded(
    await _runImport({
      user,
      survey,
      fileFormat,
      rows: [
        [clusterIdName, plotIdName, plotSizeName],
        [1, 1, 10],
      ],
      insertMissingNodes: true,
    })
  )

  const recordSummary = (
    await RecordManager.fetchRecordsSummaryBySurveyId({ surveyId, cycle: Survey.cycleOneKey, offset: 0, limit: null })
  ).list[0]
  const recordUuid = Record.getUuid(recordSummary)
  const record = await RecordManager.fetchRecordAndNodesByUuid({ surveyId, recordUuid })
  return {
    survey,
    recordUuid,
    parentNodeUuid: Node.getUuid(Record.getRootNode(record)),
  }
}

export const tableImportSkipUnchangedRowTest = async ({ user, fileFormat }) => {
  const { survey, recordUuid, parentNodeUuid } = await _openImportedPlotTable({ user, fileFormat })
  const jobDryRun = await _runImport({
    user,
    survey,
    fileFormat,
    recordUuid,
    parentNodeUuid,
    insertMissingNodes: true,
    dryRun: true,
    JobClass: DataImportValidationJob,
    rows: [
      ['plot_id', 'plot_size'],
      [1, 10],
    ],
  })
  _expectJobSucceeded(jobDryRun)
  expect(jobDryRun.result.skippedRows).toBe(1)
  expect(jobDryRun.result.addedRows).toBe(0)
  expect(jobDryRun.result.updatedRows).toBe(0)
}

export const tableImportDuplicateKeyIsErrorTest = async ({ user, fileFormat }) => {
  const { survey, recordUuid, parentNodeUuid } = await _openImportedPlotTable({ user, fileFormat })
  const jobDryRun = await _runImport({
    user,
    survey,
    fileFormat,
    recordUuid,
    parentNodeUuid,
    insertMissingNodes: true,
    dryRun: true,
    JobClass: DataImportValidationJob,
    rows: [
      ['plot_id', 'plot_size'],
      [2, 20],
      [2, 30],
    ],
  })
  const duplicateErrors = JSON.stringify(jobDryRun.errors)
  expect(duplicateErrors).toContain('validationErrors:dataImport.tableImportDuplicateKey')
  expect(duplicateErrors).toContain('plot_id=2')
  expect(duplicateErrors).toContain('"duplicateRow":2')
  expect((await _fetchRecordsSummaries({ survey }))[0].plots).toEqual({ 1: { size: 10, sizeDouble: 20 } })
}

export const tableImportFailedValidationWritesNothingTest = async ({ user, fileFormat }) => {
  const { survey, recordUuid, parentNodeUuid } = await _openImportedPlotTable({ user, fileFormat })
  const job = await _runImport({
    user,
    survey,
    fileFormat,
    recordUuid,
    parentNodeUuid,
    insertMissingNodes: true,
    rows: [
      ['plot_id', 'plot_size'],
      [2, 'not-a-number'],
    ],
  })
  expect(job.isSucceeded()).toBe(false)
  expect((await _fetchRecordsSummaries({ survey }))[0].plots).toEqual({ 1: { size: 10, sizeDouble: 20 } })
}

const _buildNestedTablesSurvey = ({ user }) =>
  SB.survey(
    user,
    SB.entity(
      clusterName,
      SB.attribute(clusterIdName, NodeDef.nodeDefType.integer).key(),
      SB.entity(
        plotName,
        SB.attribute(plotIdName, NodeDef.nodeDefType.integer).key(),
        SB.entity(
          'section',
          SB.entity(
            'sample',
            SB.attribute('sample_id', NodeDef.nodeDefType.integer).key(),
            SB.attribute('sample_size', NodeDef.nodeDefType.integer)
          ).multiple()
        ),
        SB.entity(
          'subplot',
          SB.attribute('subplot_id', NodeDef.nodeDefType.integer).key(),
          SB.entity(
            'tree',
            SB.attribute('tree_id', NodeDef.nodeDefType.integer).key(),
            SB.attribute('tree_size', NodeDef.nodeDefType.integer)
          ).multiple()
        ).multiple()
      ).multiple()
    )
  ).buildAndStore()

const _buildNestedPlot = (plotId: number) =>
  RB.entity(
    plotName,
    RB.attribute(plotIdName, plotId),
    RB.entity('section', RB.entity('sample', RB.attribute('sample_id', 1), RB.attribute('sample_size', 10))),
    RB.entity(
      'subplot',
      RB.attribute('subplot_id', 1),
      RB.entity('tree', RB.attribute('tree_id', 1), RB.attribute('tree_size', 10))
    )
  )

const _getChild = ({ survey, record, parentNode, childName }) =>
  Record.getNodeChildByDefUuid(parentNode, NodeDef.getUuid(Survey.getNodeDefByName(childName)(survey)))(record)

const _getTableRows = ({ survey, record, parentNode, tableName }) =>
  Object.fromEntries(
    Record.getNodeChildrenByDefUuid(
      parentNode,
      NodeDef.getUuid(Survey.getNodeDefByName(tableName)(survey))
    )(record).map((row) => [
      _getChildValue({ survey, record, parentNode: row, childName: `${tableName}_id` }),
      _getChildValue({ survey, record, parentNode: row, childName: `${tableName}_size` }),
    ])
  )

export const tableImportIntoNestedTableTest = async ({ user, fileFormat }) => {
  const survey = await _buildNestedTablesSurvey({ user })
  const surveyId = Survey.getId(survey)
  const record = await RB.record(
    user,
    survey,
    RB.entity(clusterName, RB.attribute(clusterIdName, 1), _buildNestedPlot(1), _buildNestedPlot(2))
  ).buildAndStore()
  const recordUuid = Record.getUuid(record)

  const plots = Record.getNodeChildrenByDefUuid(
    Record.getRootNode(record),
    NodeDef.getUuid(Survey.getNodeDefByName(plotName)(survey))
  )(record)
  const findPlot = (plotId: number) =>
    plots.find((plot) => _getChildValue({ survey, record, parentNode: plot, childName: plotIdName }) === plotId)
  const getParent = (plotId: number, childName: string) =>
    _getChild({ survey, record, parentNode: findPlot(plotId), childName })

  const nestedTables = [
    { parentName: 'section', tableName: 'sample' },
    { parentName: 'subplot', tableName: 'tree' },
  ]
  for (const { parentName, tableName } of nestedTables) {
    const importParams = {
      user,
      survey,
      fileFormat,
      entityName: tableName,
      recordUuid,
      parentNodeUuid: Node.getUuid(getParent(2, parentName)),
      insertMissingNodes: true,
      rows: [
        [`${tableName}_id`, `${tableName}_size`],
        [1, 11],
        [2, 20],
        [3, 30],
      ],
    }

    const jobDryRun = await _runImport({ ...importParams, dryRun: true, JobClass: DataImportValidationJob })
    _expectJobSucceeded(jobDryRun)
    expect(jobDryRun.result.addedRows).toBe(2)
    expect(jobDryRun.result.updatedRows).toBe(1)

    _expectJobSucceeded(await _runImport(importParams))

    const recordUpdated = await RecordManager.fetchRecordAndNodesByUuid({ surveyId, recordUuid })
    const getRows = (plotId: number) =>
      _getTableRows({ survey, record: recordUpdated, parentNode: getParent(plotId, parentName), tableName })
    expect(getRows(2)).toEqual({ 1: 11, 2: 20, 3: 30 })
    expect(getRows(1)).toEqual({ 1: 10 })
  }
}
