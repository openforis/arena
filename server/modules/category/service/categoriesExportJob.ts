import * as Category from '@core/survey/category'
import Job from '@server/job/job'
import * as SurveyManager from '@server/modules/survey/manager/surveyManager'
import * as FileUtils from '@server/utils/file/fileUtils'
import { ZipArchiver } from '@server/utils/file/zipArchiver'
import * as CategoryManager from '../manager/categoryManager'

export default class CategoriesExportJob extends Job {
  static readonly type = 'CategoriesExportJob'
  archiver: ZipArchiver
  categoriesTempFolderName: string

  constructor(params, type = CategoriesExportJob.type) {
    super(type, params)
  }

  async execute() {
    const { surveyId, draft } = this.context

    // prepare temp output file
    const tempFileName = FileUtils.newTempFileName()
    const outputFilePath = FileUtils.tempFilePath(tempFileName)
    this.logDebug(`using temp output file: ${tempFileName}`)
    this.setContext({ tempFileName })
    this.registerOutputFile(tempFileName)

    // create archiver
    this.archiver = new ZipArchiver(FileUtils.createWriteStream(outputFilePath))

    // fetch list of categories
    const categories = await CategoryManager.fetchCategoriesBySurveyId({ surveyId, draft }, this.tx)
    this.total = categories.length

    // temp folder to be deleted on job end
    this.categoriesTempFolderName = FileUtils.newTempFolderName()
    await FileUtils.mkdir(FileUtils.tempFilePath(this.categoriesTempFolderName))

    // export categories one by one
    for (let index = 0; index < categories.length; index++) {
      const category = categories[index]
      await this.exportCategory({ category, index }) // NOSONAR
    }
  }

  async exportCategory({ category, index }) {
    const { surveyId, fileFormat, draft } = this.context

    // create temp file
    const categoryTempFileName = FileUtils.newTempFileName()
    const categoryTempFilePath = FileUtils.tempFilePath(categoryTempFileName, this.categoriesTempFolderName)

    // export category into temp file
    const outputStream = FileUtils.createWriteStream(categoryTempFilePath)
    const survey = await SurveyManager.fetchSurveyById({ surveyId, draft })
    await CategoryManager.exportCategoryToStream({
      survey,
      categoryUuid: category.uuid,
      draft,
      fileFormat,
      outputStream,
    })

    // write to archive
    const zipEntryName = Category.getName(category) || `category_${index}`
    const zipEntryNameFull = `${zipEntryName}.${fileFormat}`
    this.archiver.addFile(categoryTempFilePath, zipEntryNameFull)

    this.incrementProcessedItems()
  }

  beforeSuccess() {
    const { tempFileName } = this.context

    this.setResult({ tempFileName })
    return Promise.resolve()
  }

  async onEnd() {
    await super.onEnd()
    await this.archiver.finalize()

    // delete temp directory (with all the category temp files added to the archive)
    await FileUtils.rmdir(FileUtils.tempFilePath(this.categoriesTempFolderName))
  }
}
