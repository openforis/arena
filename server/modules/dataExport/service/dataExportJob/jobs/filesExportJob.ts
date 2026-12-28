import { ArenaUuid, Objects } from '@openforis/arena-core'

import * as Survey from '@core/survey/survey'
import Job, { type JobParams } from '@server/job/job'
import * as SurveyFileService from '@server/modules/survey/service/surveyFileService'
import * as SurveyRdbService from '@server/modules/surveyRdb/service/surveyRdbService'
import * as FileUtils from '@server/utils/file/fileUtils'

const filesOutputDir = 'files'

export default class FilesExportJob extends Job {
  constructor(params?: Partial<JobParams>) {
    super('FilesExportJob', params)
  }

  async execute() {
    const { survey, cycle, fileNamesByFileUuid, includeDataFromAllCycles, recordUuids } = this.context

    const { fileUuidsByCycle, total } = await SurveyRdbService.fetchEntitiesFileUuidsByCycle({
      user: this.user,
      survey,
      cycle,
      includeDataFromAllCycles,
      filterRecordUuids: recordUuids,
    })
    this.total = total

    // write the files in subfolders by cycle
    for (const [cycle, fileUuids] of Object.entries(fileUuidsByCycle as Record<string, ArenaUuid[]>)) {
      for (const fileUuid of fileUuids) {
        const exportedFileName = fileNamesByFileUuid[fileUuid]
        if (Objects.isNotEmpty(exportedFileName)) {
          await this.writeFile({ fileUuid, cycle }) // NOSONAR
        }
        this.incrementProcessedItems()
      }
    }
  }

  async writeFile({ fileUuid, cycle }) {
    const { survey, outputDir, fileNamesByFileUuid } = this.context
    const surveyId = Survey.getId(survey)

    const fileSummary = await SurveyFileService.fetchFileSummaryByUuid(surveyId, fileUuid, this.tx)
    if (!fileSummary) {
      this.logWarn(`File with UUID ${fileUuid} not found`)
      return false
    }
    const recordFileContent = await SurveyFileService.fetchFileContentAsStream({ surveyId, fileSummary }, this.tx)
    if (!recordFileContent) {
      this.logWarn(`File content for file with UUID ${fileUuid} not found`)
      return false
    }
    const cycleFilesOutputDirPath = FileUtils.join(outputDir, filesOutputDir, cycle)
    if (!FileUtils.exists(cycleFilesOutputDirPath)) {
      await FileUtils.mkdir(cycleFilesOutputDirPath)
    }
    const exportedFileName = fileNamesByFileUuid[fileUuid]
    const tempFilePath = FileUtils.join(cycleFilesOutputDirPath, exportedFileName)
    await FileUtils.writeFile(tempFilePath, recordFileContent)

    return true
  }
}
