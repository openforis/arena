import { type ArenaUuid, Objects } from '@openforis/arena-core'

import * as SurveyFile from '@core/survey/surveyFile'
import Job, { type JobParams } from '@server/job/job'
import * as SurveyFileService from '@server/modules/survey/service/surveyFileService'
import { ExportFile } from '../exportFile'

export default class RecordFilesExportJob extends Job {
  constructor(params?: Partial<JobParams>) {
    super('RecordFilesExportJob', params)
  }

  async execute() {
    const { archive, surveyId, recordUuids, excludedFileUuids = [] } = this.context
    // files the client asking for the export already has (see the records export API): only their content is
    // left out, the records still reference them
    const excludedFileUuidsSet = new Set(excludedFileUuids)

    const filesSummaries = await SurveyFileService.fetchFileSummariesBySurveyId(surveyId, this.tx)
    const recordUuidsSet = Objects.isEmpty(recordUuids) ? null : new Set<ArenaUuid>(recordUuids)
    const filesSummariesIncluded = filesSummaries.filter((fileSummary) => {
      const type = SurveyFile.getType(fileSummary)
      if (type !== SurveyFile.SurveyFileType.recordAttachment) {
        return false
      }
      if (excludedFileUuidsSet.has(SurveyFile.getUuid(fileSummary))) {
        return false
      }
      return !recordUuidsSet || recordUuidsSet.has(SurveyFile.getRecordUuid(fileSummary))
    })

    const filesCount = filesSummariesIncluded.length
    this.total = filesCount

    this.logDebug(`file(s) to export: ${filesCount}`)

    if (filesCount > 0) {
      archive.append(JSON.stringify(filesSummariesIncluded, null, 2), { name: ExportFile.filesSummaries })

      // write each file content into a separate binary file
      for (const fileSummary of filesSummariesIncluded) {
        if (this.isCanceled()) {
          break
        }
        const fileUuid = SurveyFile.getUuid(fileSummary)
        const fileContentStream = await SurveyFileService.fetchFileContentAsStream({ surveyId, fileSummary }, this.tx) // NOSONAR
        archive.append(fileContentStream, { name: ExportFile.file({ fileUuid }) })
        this.incrementProcessedItems()
      }
    }
  }
}
