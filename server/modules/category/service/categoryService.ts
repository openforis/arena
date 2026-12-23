import type { Response as ExpressResponse } from 'express'

import type { ArenaCategory, ArenaSurvey, ArenaUser, ArenaUuid } from '@openforis/arena-core'
import { Authorizer, Points } from '@openforis/arena-core'

import { ExportFileNameGenerator } from '@common/dataExport/exportFileNameGenerator'
import { FileFormats } from '@core/fileFormats'
import * as NumberUtils from '@core/numberUtils'
import * as Record from '@core/record/record'
import * as Category from '@core/survey/category'
import type { CategoryImportSummary } from '@core/survey/categoryImportSummary'
import * as CategoryItem from '@core/survey/categoryItem'
import * as ItemImage from '@core/survey/itemImage'
import * as Survey from '@core/survey/survey'
import * as User from '@core/user/user'
import * as JobManager from '@server/job/jobManager'
import { CategoryImportTemplateGenerator } from '@server/modules/category/manager/categoryImportTemplateGenerator'
import * as CategoryItemLabelsManager from '@server/modules/category/manager/categoryItemLabelsManager'
import * as CategoryManager from '@server/modules/category/manager/categoryManager'
import * as ItemImagesImportTemplate from '@server/modules/survey/manager/itemImagesImportTemplate'
import * as SurveyManager from '@server/modules/survey/manager/surveyManager'
import * as FlatDataWriter from '@server/utils/file/flatDataWriter'
import * as Response from '@server/utils/response'
import UnauthorizedError from '@server/utils/unauthorizedError'

import CategoriesBatchImportJob from './categoriesBatchImportJob'
import CategoriesExportJob from './categoriesExportJob'
import CategoryGeoPackageExportJob from './categoryGeoPackageExportJob'
import CategoryImportJob from './categoryImportJob'
import * as CategoryImportJobParams from './categoryImportJobParams'
import { createSamplingPointDataRecordFinder } from './samplingPointDataRecordFinder'

export const importCategory = ({
  user,
  surveyId,
  categoryUuid,
  summary,
}: {
  user: ArenaUser
  surveyId: number
  categoryUuid: ArenaUuid
  summary: CategoryImportSummary
}) => {
  const job = new CategoryImportJob({
    user,
    surveyId,
    [CategoryImportJobParams.keys.categoryUuid]: categoryUuid,
    [CategoryImportJobParams.keys.summary]: summary,
  })

  JobManager.enqueueJob(job)

  return job
}

export const createBatchImportJob = ({
  user,
  surveyId,
  inputFileId,
}: {
  user: ArenaUser
  surveyId: number
  inputFileId: string
}) => {
  const job = new CategoriesBatchImportJob({ user, surveyId, inputFileId })
  JobManager.enqueueJob(job)
  return job
}

export const exportCategory = async ({
  surveyId,
  categoryUuid,
  draft,
  language = null,
  includeUuid = false,
  includeSingleCode = false,
  includeCodeJoint = false,
  includeLevelPosition = false,
  includeReportingDataCumulativeArea = false,
  res,
  fileFormat = FileFormats.csv,
}: {
  surveyId: number
  categoryUuid: ArenaUuid
  draft: boolean
  language?: string
  includeUuid?: boolean
  includeSingleCode?: boolean
  includeCodeJoint?: boolean
  includeLevelPosition?: boolean
  includeReportingDataCumulativeArea?: boolean
  res: ExpressResponse
  fileFormat?: string
}) => {
  const survey = await SurveyManager.fetchSurveyById({ surveyId, draft })
  const category = await CategoryManager.fetchCategoryAndLevelsByUuid({ surveyId, categoryUuid, draft })
  const fileName = ExportFileNameGenerator.generate({
    survey,
    fileType: 'Category',
    fileFormat,
    itemName: Category.getName(category),
  })
  Response.setContentTypeFile({ res, fileName, fileFormat })

  await CategoryManager.exportCategoryToStream({
    survey,
    categoryUuid,
    draft,
    language,
    includeUuid,
    includeSingleCode,
    includeCodeJoint,
    includeLevelPosition,
    includeReportingDataCumulativeArea,
    outputStream: res,
    fileFormat,
  })
}

// ZIP file with the table file (with the image columns) and the example images
const sendTemplateWithImages = async ({
  res,
  survey,
  category,
  fileType,
  fileFormat,
  rows,
}: {
  res: ExpressResponse
  survey: ArenaSurvey
  category: ArenaCategory | null
  fileType: string
  fileFormat: string
  rows: Record<string, unknown>[]
}) => {
  const itemName = category ? Category.getName(category) : undefined
  const langs = Survey.getLanguages(Survey.getSurveyInfo(survey)) as string[]
  const { rows: rowsWithImages, imageFiles } = ItemImagesImportTemplate.addImageColumns({
    rows,
    count: category ? ItemImage.getMaxCount(category) : ItemImage.maxCountDefault,
    langs,
    examples: ItemImagesImportTemplate.exampleImages.categoryItems,
    // item codes (code columns are the first ones)
    getRowName: (row) =>
      `item_${Object.entries(row)
        .filter(([column, value]) => column.endsWith('code') && typeof value === 'string' && value)
        .map(([, value]) => value as string)
        .join('-')}`,
  })
  const tableFileName = ExportFileNameGenerator.generate({ survey, fileType, itemName, fileFormat })
  await ItemImagesImportTemplate.sendTemplateZip({
    res,
    zipFileName: ExportFileNameGenerator.generate({ survey, fileType, itemName, fileFormat: FileFormats.zip }),
    tableFileName: tableFileName.slice(0, tableFileName.lastIndexOf('.')),
    fileFormat,
    rows: rowsWithImages,
    imageFiles,
  })
}

export const exportCategoryImportTemplateGeneric = async ({
  surveyId,
  draft,
  res,
  fileFormat,
  withImages = false,
}: {
  surveyId: number
  draft: boolean
  res: ExpressResponse
  fileFormat: string
  withImages?: boolean
}) => {
  const survey = await SurveyManager.fetchSurveyById({ surveyId, draft })
  const templateData = CategoryImportTemplateGenerator.generateTemplate({ survey })
  const fileType = 'CategoryImportGeneric'
  if (withImages) {
    await sendTemplateWithImages({ res, survey, category: null, fileType, fileFormat, rows: templateData })
    return
  }
  const fileName = ExportFileNameGenerator.generate({ survey, fileType, fileFormat })
  Response.setContentTypeFile({ res, fileName, fileFormat })
  await FlatDataWriter.writeItemsToStream({ outputStream: res, fileFormat, items: templateData })
}

export const exportCategoryImportTemplate = async ({
  surveyId,
  categoryUuid,
  draft,
  res,
  fileFormat,
  withImages = false,
}: {
  surveyId: number
  categoryUuid: ArenaUuid
  draft: boolean
  res: ExpressResponse
  fileFormat: string
  withImages?: boolean
}) => {
  const category = await CategoryManager.fetchCategoryAndLevelsByUuid({ surveyId, categoryUuid, draft })
  const survey = await SurveyManager.fetchSurveyById({ surveyId, draft })
  const templateData = CategoryImportTemplateGenerator.generateTemplate({ survey, category })
  if (withImages) {
    await sendTemplateWithImages({ res, survey, category, fileType: 'CategoryImport', fileFormat, rows: templateData })
    return
  }
  const categoryName = Category.getName(category)
  const fileName = ExportFileNameGenerator.generate({
    survey,
    fileType: 'CategoryImport',
    itemName: categoryName,
    fileFormat,
  })
  Response.setContentTypeFile({ res, fileName, fileFormat })
  await FlatDataWriter.writeItemsToStream({ outputStream: res, fileFormat, items: templateData })
}

export const exportCategoryImportTemplateSamplingPointData = async ({
  surveyId,
  draft,
  res,
  fileFormat,
}: {
  surveyId: number
  draft: boolean
  res: ExpressResponse
  fileFormat: string
}) => {
  const survey = await SurveyManager.fetchSurveyById({ surveyId, draft })
  const templateData = CategoryImportTemplateGenerator.generateSamplingPointDataTemplate({ survey })
  const fileName = ExportFileNameGenerator.generate({ survey, fileType: 'SamplingPointDataImport', fileFormat })
  Response.setContentTypeFile({ res, fileName, fileFormat })
  await FlatDataWriter.writeItemsToStream({ outputStream: res, fileFormat, items: templateData })
}

export const exportAllCategories = ({
  user,
  surveyId,
  fileFormat,
  draft,
}: {
  user: ArenaUser
  surveyId: number
  fileFormat: string
  draft: boolean
}) => {
  const job = new CategoriesExportJob({
    user,
    surveyId,
    fileFormat,
    draft,
  })

  JobManager.enqueueJob(job)

  return job
}

export const exportCategoryToGeoPackage = ({
  user,
  surveyId,
  categoryUuid,
  draft,
}: {
  user: ArenaUser
  surveyId: number
  categoryUuid: ArenaUuid
  draft: boolean
}) => {
  const job = new CategoryGeoPackageExportJob({ user, surveyId, categoryUuid, draft })

  JobManager.enqueueJob(job)

  return job
}

const _getSamplingPointDataCategory = async ({ surveyId, draft = true }: { surveyId: number; draft?: boolean }) => {
  const categories = await CategoryManager.fetchCategoriesBySurveyId({ surveyId, draft })
  return categories.find((category) => Category.getName(category) === Category.samplingPointDataCategoryName)
}

export const countSamplingPointData = async ({
  surveyId,
  levelIndex = 0,
}: {
  surveyId: number
  levelIndex?: number
}) => {
  const category = await _getSamplingPointDataCategory({ surveyId })
  const categoryUuid = Category.getUuid(category)
  const count = await CategoryManager.countItemsByLevelIndex({ surveyId, categoryUuid, levelIndex })
  return count
}

export const fetchSamplingPointData = async ({
  surveyId,
  levelIndex = 0,
  limit,
  offset,
}: {
  surveyId: number
  levelIndex?: number
  limit: number | null
  offset: number
}) => {
  const draft = true
  const category = await _getSamplingPointDataCategory({ surveyId, draft })
  if (!category) return []

  const [items, survey] = await Promise.all([
    CategoryManager.fetchItemsByLevelIndex({
      surveyId,
      categoryUuid: Category.getUuid(category),
      levelIndex,
      limit,
      offset,
      draft,
    }),
    SurveyManager.fetchSurveyAndNodeDefsBySurveyId({ surveyId, draft }),
  ])

  const recordFinder = await createSamplingPointDataRecordFinder({ surveyId, survey, draft })

  const surveyInfo = Survey.getSurveyInfo(survey)
  const srsIndex = Survey.getSRSIndex(surveyInfo)

  const samplingPointData = items.reduce((acc, item) => {
    const location = CategoryItem.getExtraProp(Category.locationItemExtraDefName)(item)
    if (!location) return acc

    const codes = CategoryItem.getCodesHierarchy(item)
    const point = Points.parse(location)
    const pointLatLong = Points.toLatLong(point, srsIndex)

    const record = recordFinder?.(item)

    acc.push({
      uuid: CategoryItem.getUuid(item),
      codes,
      latLng: [pointLatLong.y, pointLatLong.x],
      location,
      ...(record ? { recordUuid: Record.getUuid(record) } : {}),
    })
    return acc
  }, [])
  return samplingPointData
}

/**
 * Validates that the given value is a positive integer survey id.
 * @param {!object} params - Parameters object.
 * @param {number|string} params.surveyId - The value to validate.
 * @param {!string} params.paramName - The name of the parameter, used in the error message.
 * @returns {number} The survey id, converted to a number.
 * @throws {Error} If the value is not a positive integer.
 */
const _validateSurveyId = ({ surveyId, paramName }: { surveyId: number; paramName: string }) => {
  if (!NumberUtils.isInteger(surveyId) || Number(surveyId) <= 0) {
    throw new Error(`${paramName} must be a positive integer`)
  }
  return Number(surveyId)
}

/**
 * Clones a category from another survey into the given survey, after validating the survey ids
 * and checking that the user is allowed to view the source survey.
 * @param {!object} params - Parameters object.
 * @param {!object} params.user - The user performing this operation.
 * @param {!number} params.sourceSurveyId - The id of the survey the category is cloned from.
 * @param {!string} params.sourceCategoryUuid - The uuid of the category to clone.
 * @param {!number} params.targetSurveyId - The id of the survey the category is cloned into.
 * @returns {Promise<Category>} The cloned and validated category.
 * @throws {UnauthorizedError} If the user is not allowed to view the source survey.
 */
export const cloneCategoryFromSurvey = async ({
  user,
  sourceSurveyId,
  sourceCategoryUuid,
  targetSurveyId,
}: {
  user: ArenaUser
  sourceSurveyId: number
  sourceCategoryUuid: ArenaUuid
  targetSurveyId: number
}) => {
  const sourceSurveyIdValidated = _validateSurveyId({ surveyId: sourceSurveyId, paramName: 'sourceSurveyId' })
  const targetSurveyIdValidated = _validateSurveyId({ surveyId: targetSurveyId, paramName: 'targetSurveyId' })

  const sourceSurvey = await SurveyManager.fetchSurveyById({ surveyId: sourceSurveyIdValidated })
  const sourceSurveyInfo = Survey.getSurveyInfo(sourceSurvey)
  if (!Authorizer.canViewSurvey(user, sourceSurveyInfo)) {
    throw new UnauthorizedError(User.getName(user))
  }

  return CategoryManager.cloneCategoryFromSurvey({
    user,
    sourceSurveyId: sourceSurveyIdValidated,
    sourceCategoryUuid,
    targetSurveyId: targetSurveyIdValidated,
  })
}

export const {
  insertCategory,
  createImportSummary,
  createImportSummaryFromStream,
  insertLevel,
  insertItem,
  insertItems,

  insertItemsInBatch,

  countCategories,
  fetchCategoriesBySurveyId,
  fetchCategoriesAndLevelsBySurveyId,
  fetchCategoryAndLevelsByUuid,
  countItemsByParentUuid,
  fetchItemsByParentUuid,
  fetchItemsByCategoryUuid,
  countItemsBySurveyId,
  countItemsByLevelIndex,
  fetchItemsByLevelIndex,
  fetchItemsCountIndexedByCategoryUuid,

  updateCategoryProp,
  updateCategoryItemExtraDefItem,
  cleanupCategory,
  convertCategoryToReportingData,
  convertCategoryToSamplingPointData,
  convertCategoryToGeoPackage,
  updateLevelProp,
  updateItemProp,
  updateItemsIndex,

  deleteCategory,
  deleteLevel,
  deleteItem,

  initializeSurveyCategoryItemsIndexes,
  initializeCategoryItemIndexesForSurvey,
} = CategoryManager

// assistant suggestion 6
export const { countItemsMissingLabels, fetchItemsMissingLabels, updateItemsLabels } = CategoryItemLabelsManager
