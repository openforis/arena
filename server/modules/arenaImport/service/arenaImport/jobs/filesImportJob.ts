import { type ArenaUuid, Objects } from '@openforis/arena-core'

import * as SurveyFile from '@core/survey/surveyFile'
import SystemError from '@core/systemError'
import type { JobParams } from '@server/job/job'
import * as SurveyFileService from '@server/modules/survey/service/surveyFileService'
import * as ArenaSurveyFileZip from '../model/arenaSurveyFileZip'

import { FileImportBaseJob } from './filesImportBaseJob'

export default class FilesImportJob extends FileImportBaseJob {
  constructor(params?: Partial<JobParams>) {
    super('FilesImportJob', params)
  }

  async execute() {
    const filesSummaries = await this.fetchFilesSummaries()

    await this.checkFileUuidsAreValid(filesSummaries)

    if (filesSummaries?.length > 0) {
      await this.checkFilesNotExceedingAvailableQuota(filesSummaries)

      this.total = filesSummaries.length

      for (const fileSummary of filesSummaries) {
        if (this.isCancelRequestedOrNotRunning()) return

        await this.importFile(fileSummary) // NOSONAR
        this.incrementProcessedItems()
      }
      await this.deleteOrphanFiles()
    } else {
      this.logInfo('no files found')
    }
  }

  async importFile(fileSummary) {
    const { surveyId, skipMissingFiles = false } = this.context
    let file = { ...fileSummary }

    file = SurveyFile.cleanupInvalidProps(file)

    // load file content from a separate file
    const fileUuid = SurveyFile.getUuid(fileSummary)
    const fileName = SurveyFile.getName(fileSummary)
    const fileContent = await this.fetchFileContent({ fileName, fileUuid })
    const recordUuid = SurveyFile.getRecordUuid(fileSummary)
    if (fileContent) {
      file = SurveyFile.assocContent(fileContent)(file)

      // update file size with actual file content length
      file = SurveyFile.assocSize(Buffer.byteLength(fileContent))(file)

      await this.persistFile(file)
    } else {
      const missingFileContentMessage = `Record ${recordUuid}: missing content for file ${fileUuid} (${fileName})`
      if (skipMissingFiles) {
        const detailedMessage = `Survey ${surveyId} - ${missingFileContentMessage}`
        this.logWarn(detailedMessage)
        this.missingFileSummaries.push(fileSummary)
      } else {
        throw new Error(missingFileContentMessage)
      }
    }
  }

  fetchFilesSummaries() {
    const { arenaSurveyFileZip } = this.context
    return ArenaSurveyFileZip.getFilesSummaries(arenaSurveyFileZip)
  }

  fetchFileContent({ fileName: _fileName, fileUuid }) {
    const { arenaSurveyFileZip } = this.context
    return ArenaSurveyFileZip.getFile(arenaSurveyFileZip, fileUuid)
  }

  async checkFilesNotExceedingAvailableQuota(filesSummaries) {
    const { surveyId } = this.context
    const filesStatistics = await SurveyFileService.fetchFilesStatistics({ surveyId })
    const totalSize = filesSummaries.reduce((tot, fileSummary) => tot + SurveyFile.getSize(fileSummary), 0)
    if (totalSize > filesStatistics.availableSpace) {
      throw new SystemError('cannotImportFilesExceedingQuota')
    }
  }

  async checkFileUuidsAreValid(filesSummaries) {
    const { recordsFileUuids, skipMissingFiles, surveyId } = this.context
    const { tx } = this

    if (Objects.isEmpty(recordsFileUuids)) {
      this.logDebug('no files to restore in the records')
      return
    }
    if (Objects.isEmpty(filesSummaries) && !skipMissingFiles) {
      // files data in records but not in the files folder being restored
      throw new Error('missing files summary file')
    }

    const filesUuids = new Set<ArenaUuid>(filesSummaries.map(SurveyFile.getUuid))
    this.logDebug(`files to be imported: ${filesUuids.size}`)

    const missingRecordFileUuidsInFiles = recordsFileUuids.filter((recordFileUuid) => !filesUuids.has(recordFileUuid))

    // A referenced file missing from this archive isn't necessarily missing content: a mobile
    // client can deliberately omit a file it knows the server already has, to save upload
    // bandwidth (see RecordsExportFileGenerationJob on the mobile side). Only files that are
    // neither in the archive nor already stored (or soft-deleted) count as actually missing.
    const existingNonDeletedFileUuids = new Set(
      await SurveyFileService.fetchExistingNonDeletedFileUuids(
        { surveyId, fileUuids: missingRecordFileUuidsInFiles },
        tx
      )
    )
    const actuallyMissingFileUuids = missingRecordFileUuidsInFiles.filter(
      (fileUuid) => !existingNonDeletedFileUuids.has(fileUuid)
    )
    if (actuallyMissingFileUuids.length > 0) {
      throw new Error(`missing files with UUIDs ${actuallyMissingFileUuids}`)
    }
  }

  async deleteOrphanFiles() {
    const { context, tx } = this
    const { dryRun, filesToDeleteByUuid, updatedFilesByUuid, surveyId } = context

    if (Objects.isEmpty(filesToDeleteByUuid)) return

    const filesToDeleteArray = Object.values(filesToDeleteByUuid)
    for (const file of filesToDeleteArray) {
      const fileUuid = SurveyFile.getUuid(file)
      if (!updatedFilesByUuid[fileUuid]) {
        if (!dryRun) {
          await SurveyFileService.deleteFileByUuid({ surveyId, fileUuid }, tx) // NOSONAR
        }
        this.deletedFileUuids.push(fileUuid)
      }
    }
  }
}
