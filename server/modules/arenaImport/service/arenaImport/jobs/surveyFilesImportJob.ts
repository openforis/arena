import * as Survey from '@core/survey/survey'
import * as SurveyAreaOfInterest from '@core/survey/surveyAreaOfInterest'
import * as SurveyBranding from '@core/survey/surveyBranding'
import * as SurveyFile from '@core/survey/surveyFile'
import type { JobParams } from '@server/job/job'
import * as ArenaSurveyFileZip from '../model/arenaSurveyFileZip'

import { FileImportBaseJob } from './filesImportBaseJob'

export default class SurveyFilesImportJob extends FileImportBaseJob {
  constructor(params?: Partial<JobParams>) {
    super('SurveyFilesImportJob', params)
  }

  async execute() {
    const { arenaSurveyFileZip, survey, surveyId, skipMissingFiles = false } = this.context

    const surveyInfo = Survey.getSurveyInfo(survey)
    const preloadedMapLayerFiles = Survey.getPreloadedMapLayers(surveyInfo)
    const surveyDocImageFiles = Survey.getSurveyDocImages(surveyInfo)
    const brandingFiles = SurveyBranding.getBrandingFileSummaries(SurveyBranding.getBranding(surveyInfo))
    const areaOfInterestFiles = SurveyAreaOfInterest.getAreaOfInterestFileSummaries(surveyInfo)
    // chain MAU files metadata is not part of the survey definition: read it from its own manifest file
    const chainMauFiles = await ArenaSurveyFileZip.getChainMauFilesSummaries(arenaSurveyFileZip)
    // category item and taxon images: their metadata is in the items / taxa props
    const itemImageFiles = await ArenaSurveyFileZip.getItemImageFilesSummaries(arenaSurveyFileZip)

    const fileSummaries = [
      ...preloadedMapLayerFiles,
      ...surveyDocImageFiles,
      ...brandingFiles,
      ...areaOfInterestFiles,
      ...chainMauFiles,
      ...itemImageFiles,
    ]

    this.total = fileSummaries.length

    if (this.total > 0) {
      this.logDebug(`survey files to import: ${this.total}`)
      await this.checkFilesNotExceedingAvailableQuota(fileSummaries)
      for (const fileSummary of fileSummaries) {
        if (this.isCanceled()) {
          break
        }
        let file = { ...fileSummary }

        // load file content
        const fileUuid = SurveyFile.getUuid(fileSummary)
        const fileName = SurveyFile.getName(fileSummary)
        const fileContent = await ArenaSurveyFileZip.getSurveyFile(arenaSurveyFileZip, fileUuid) // NOSONAR

        if (!fileContent && !skipMissingFiles) {
          throw new Error(`Missing content for file ${fileUuid} (${fileName})`)
        }
        if (fileContent) {
          file = SurveyFile.assocContent(fileContent)(file)

          // update file size with actual file content length
          file = SurveyFile.assocSize(Buffer.byteLength(fileContent))(file)

          await this.persistFile(file) // NOSONAR
        } else {
          this.logWarn(`Survey ${surveyId}: missing content for survey file ${fileUuid} (${fileName})`)
        }
        this.incrementProcessedItems()
      }
    }
  }
}
