import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

import type { ArenaRecord, ArenaRecordNode, ArenaSurvey, ArenaUser } from '@openforis/arena-core'

import { getExtensionByFileFormat } from '@core/fileFormats'
import * as Node from '@core/record/node'
import * as Record from '@core/record/record'
import * as NodeDef from '@core/survey/nodeDef'
import * as NodeDefExpression from '@core/survey/nodeDefExpression'
import * as Survey from '@core/survey/survey'
import DataImportJob from '@server/modules/dataImport/service/dataImportJob/dataImportJob'
import * as RecordManager from '@server/modules/record/manager/recordManager'
import { toFileContent, type FlatDataFileFormat, type Rows } from '../../../utils/flatDataImportTestUtils'
import * as SB from '../../../utils/surveyBuilder'

export const clusterName = 'cluster'
export const clusterIdName = 'cluster_id'
export const plotsCountName = 'plots_count'
export const plotName = 'plot'
export const plotIdName = 'plot_id'
export const plotSizeName = 'plot_size'
export const plotSizeDoubleName = 'plot_size_double'

type ImportJob = {
  start: () => Promise<unknown>
  isSucceeded: () => boolean
  status: string
  errors: unknown
  result?: {
    entitiesCreated?: number
    entitiesDeleted?: number
    insertedRecords?: number
    updatedRecords?: number
    addedRows?: number
    updatedRows?: number
    skippedRows?: number
  }
}

type ImportJobClass = new (params: Record<string, unknown>) => ImportJob

// plots_count and plot_size_double are calculated attributes: import must update them
// even when dependents are recalculated once per record.
export const buildClusterPlotSurvey = ({ user }: { user: ArenaUser }) =>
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

const writeTempImportFile = async ({ fileFormat, rows }: { fileFormat: FlatDataFileFormat; rows: Rows }) => {
  const extension = getExtensionByFileFormat(fileFormat)
  const filePath = path.join(os.tmpdir(), `arena_data_import_test_${Date.now()}_${Math.random()}.${extension}`)
  fs.writeFileSync(filePath, await toFileContent({ fileFormat, rows }))
  return filePath
}

// the job deletes the file when it ends
export const runClusterPlotImport = async ({
  user,
  survey,
  entityName = plotName,
  fileFormat,
  rows,
  JobClass = DataImportJob,
  ...params
}: {
  user: ArenaUser
  survey: ArenaSurvey
  entityName?: string
  fileFormat: FlatDataFileFormat
  rows: Rows
  JobClass?: ImportJobClass
  [key: string]: unknown
}) => {
  const entityDef = Survey.getNodeDefByName(entityName)(survey)
  const job = new JobClass({
    user,
    surveyId: Survey.getId(survey),
    filePath: await writeTempImportFile({ fileFormat, rows }),
    fileFormat,
    abortOnErrors: true,
    cycle: Survey.cycleOneKey,
    nodeDefUuid: NodeDef.getUuid(entityDef),
    ...params,
  })
  await job.start()
  return job
}

export const getChildValue = ({
  survey,
  record,
  parentNode,
  childName,
}: {
  survey: ArenaSurvey
  record: ArenaRecord
  parentNode: ArenaRecordNode
  childName: string
}) => {
  const childDef = Survey.getNodeDefByName(childName)(survey)
  const child = Record.getNodeChildByDefUuid(parentNode, NodeDef.getUuid(childDef))(record)
  return child ? Node.getValue(child) : undefined
}

const fetchRecords = async ({ survey }: { survey: ArenaSurvey }) => {
  const surveyId = Survey.getId(survey)
  const { list: recordSummaries } = await RecordManager.fetchRecordsSummaryBySurveyId({
    surveyId,
    cycle: Survey.cycleOneKey,
    offset: 0,
    limit: null,
  })
  return Promise.all(
    recordSummaries.map((recordSummary) =>
      RecordManager.fetchRecordAndNodesByUuid({ surveyId, recordUuid: Record.getUuid(recordSummary) })
    )
  )
}

// returns records as { clusterId, plotsCount, plots: { [plotId]: { size, sizeDouble } } }
export const fetchClusterPlotRecordsSummaries = async ({ survey }: { survey: ArenaSurvey }) => {
  const records = await fetchRecords({ survey })
  const plotDef = Survey.getNodeDefByName(plotName)(survey)
  return records
    .map((record) => {
      const root = Record.getRootNode(record)
      const plots = Record.getNodeChildrenByDefUuid(
        root,
        NodeDef.getUuid(plotDef)
      )(record).reduce<Record<string, { size: unknown; sizeDouble: unknown }>>((acc, plot) => {
        const plotId = String(getChildValue({ survey, record, parentNode: plot, childName: plotIdName }))
        acc[plotId] = {
          size: getChildValue({ survey, record, parentNode: plot, childName: plotSizeName }),
          sizeDouble: getChildValue({ survey, record, parentNode: plot, childName: plotSizeDoubleName }),
        }
        return acc
      }, {})
      return {
        clusterId: Number(getChildValue({ survey, record, parentNode: root, childName: clusterIdName })),
        plotsCount: getChildValue({ survey, record, parentNode: root, childName: plotsCountName }),
        plots,
      }
    })
    .sort((a, b) => a.clusterId - b.clusterId)
}

export const expectImportJobSucceeded = (job: ImportJob) => {
  if (!job.isSucceeded()) {
    throw new Error(`Data import job not succeeded (status: ${job.status}): ${JSON.stringify(job.errors)}`)
  }
}
