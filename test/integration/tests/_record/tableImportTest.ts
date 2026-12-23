import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { PassThrough } from 'node:stream'
import { finished } from 'node:stream/promises'

import { getExtensionByFileFormat } from '@core/fileFormats'
import * as Node from '@core/record/node'
import * as Record from '@core/record/record'
import * as NodeDef from '@core/survey/nodeDef'
import * as NodeDefExpression from '@core/survey/nodeDefExpression'
import * as Survey from '@core/survey/survey'
import DataImportJob from '@server/modules/dataImport/service/dataImportJob/dataImportJob'
import DataImportValidationJob from '@server/modules/dataImport/service/dataImportValidationJob'
import { DataImportTemplateService } from '@server/modules/dataImport/service/dataImportTemplateService'
import * as RecordManager from '@server/modules/record/manager/recordManager'
import { readHeadersAndRows, toFileContent } from '../../../utils/flatDataImportTestUtils'
import * as SB from '../../../utils/surveyBuilder'

const clusterName = 'cluster'
const clusterIdName = 'cluster_id'
const plotsCountName = 'plots_count'
const plotName = 'plot'
const plotIdName = 'plot_id'
const plotSizeName = 'plot_size'
const plotSizeDoubleName = 'plot_size_double'

const _buildSurvey = ({ user }) =>
  SB.survey(
    user,
    SB.entity(
      clusterName,
      SB.attribute(clusterIdName, NodeDef.nodeDefType.integer).key(),
      SB.attribute(plotsCountName, NodeDef.nodeDefType.integer)
        .readOnly()
        .defaultValues(NodeDefExpression.createExpression({ expression: `count(${plotName}.${plotIdName})` })),
      SB.entity(
        plotName,
        SB.attribute(plotIdName, NodeDef.nodeDefType.integer).key(),
        SB.attribute(plotSizeName, NodeDef.nodeDefType.integer),
        SB.attribute(plotSizeDoubleName, NodeDef.nodeDefType.integer)
          .readOnly()
          .defaultValues(NodeDefExpression.createExpression({ expression: `${plotSizeName} * 2` }))
      ).multiple()
    )
  ).buildAndStore()

const _writeTempFile = async ({ fileFormat, rows }) => {
  const extension = getExtensionByFileFormat(fileFormat)
  const filePath = path.join(os.tmpdir(), `arena_table_import_test_${Date.now()}_${Math.random()}.${extension}`)
  fs.writeFileSync(filePath, await toFileContent({ fileFormat, rows }))
  return filePath
}

const _runImport = async ({ user, survey, fileFormat, rows, JobClass = DataImportJob, ...params }) => {
  const plotDef = Survey.getNodeDefByName(plotName)(survey)
  const job = new JobClass({
    user,
    surveyId: Survey.getId(survey),
    filePath: await _writeTempFile({ fileFormat, rows }),
    fileFormat,
    abortOnErrors: true,
    cycle: Survey.cycleOneKey,
    nodeDefUuid: NodeDef.getUuid(plotDef),
    ...params,
  })
  await job.start()
  return job
}

const _getChildValue = ({ survey, record, parentNode, childName }) => {
  const childDef = Survey.getNodeDefByName(childName)(survey)
  const child = Record.getNodeChildByDefUuid(parentNode, NodeDef.getUuid(childDef))(record)
  return child ? Node.getValue(child) : undefined
}

const _fetchRecordsSummaries = async ({ survey }) => {
  const surveyId = Survey.getId(survey)
  const { list: recordSummaries } = await RecordManager.fetchRecordsSummaryBySurveyId({
    surveyId,
    cycle: Survey.cycleOneKey,
    offset: 0,
    limit: null,
  })
  const plotDef = Survey.getNodeDefByName(plotName)(survey)
  const records = await Promise.all(
    recordSummaries.map((recordSummary) =>
      RecordManager.fetchRecordAndNodesByUuid({ surveyId, recordUuid: Record.getUuid(recordSummary) })
    )
  )
  return records
    .map((record) => {
      const root = Record.getRootNode(record)
      const plots = Record.getNodeChildrenByDefUuid(
        root,
        NodeDef.getUuid(plotDef)
      )(record).reduce((acc, plot) => {
        const plotId = _getChildValue({ survey, record, parentNode: plot, childName: plotIdName })
        acc[plotId] = {
          size: _getChildValue({ survey, record, parentNode: plot, childName: plotSizeName }),
          sizeDouble: _getChildValue({ survey, record, parentNode: plot, childName: plotSizeDoubleName }),
        }
        return acc
      }, {})
      return {
        clusterId: Number(_getChildValue({ survey, record, parentNode: root, childName: clusterIdName })),
        plotsCount: _getChildValue({ survey, record, parentNode: root, childName: plotsCountName }),
        plots,
      }
    })
    .sort((a, b) => a.clusterId - b.clusterId)
}

const _expectJobSucceeded = (job) => {
  if (!job.isSucceeded()) {
    throw new Error(`Data import job not succeeded (status: ${job.status}): ${JSON.stringify(job.errors)}`)
  }
}

export const tableImportTemplateOmitsAncestorKeysTest = async ({ user, fileFormat }) => {
  const survey = await _buildSurvey({ user })
  const surveyId = Survey.getId(survey)
  const plotDef = Survey.getNodeDefByName(plotName)(survey)
  const outputStream = new PassThrough()
  const chunks: Buffer[] = []
  outputStream.on('data', (chunk) => chunks.push(chunk))
  const res = Object.assign(outputStream, {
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