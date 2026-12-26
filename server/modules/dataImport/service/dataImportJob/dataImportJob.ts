import Job from '@server/job/job'
import PrepareImportFileJob from '@server/modules/file/service/prepareImportFileJob'
import * as FileUtils from '@server/utils/file/fileUtils'

import DataFilesImportJob from './dataFilesImportJob'
import EntitiesDeleteJob from './entitiesDeleteJob'
import FlatDataImportJob from './flatDataImportJob'

const createInternalJobs = (params: {
  includeFiles?: boolean
  deleteExistingEntities?: boolean
  [key: string]: unknown
}) => {
  const { includeFiles = false, deleteExistingEntities = false } = params
  return [
    new PrepareImportFileJob(),
    new FlatDataImportJob({ ...params, keepReaderOpenOnEnd: true }),
    ...(includeFiles ? [new DataFilesImportJob()] : []),
    ...(deleteExistingEntities ? [new EntitiesDeleteJob()] : []),
  ]
}

export default class DataImportJob extends Job {
  static readonly type: string = 'DataImportJob'

  constructor(params, type = DataImportJob.type) {
    super(type, params, createInternalJobs(params))
  }

  generateResult() {
    const result = super.combineInnerJobsResults()
    const { includeFiles } = this.context
    return Promise.resolve({
      ...result,
      entitiesDeleted: result.entitiesDeleted || 0,
      includeFiles,
    })
  }

  async onEnd() {
    await super.onEnd()

    this.errors = this.combineInnerJobsErrors()

    const flatDataImportJobInner = this.innerJobs[1] as unknown as FlatDataImportJob | undefined
    flatDataImportJobInner?.dataImportFileReader?.close()

    const { filePath } = this.context
    if (filePath) {
      await FileUtils.deleteFileAsync(filePath)
    }
  }
}
