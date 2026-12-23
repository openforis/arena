import type {
  ArenaCategory,
  ArenaCategoryItem,
  ArenaCategoryLevel,
  ArenaSurvey,
  ArenaUser,
  ArenaUuid,
  ArenaValidation,
} from '@openforis/arena-core'

import * as ActivityLog from '@common/activityLog/activityLog'
import * as A from '@core/arena'
import * as ObjectUtils from '@core/objectUtils'
import * as StringUtils from '@core/stringUtils'
import * as Category from '@core/survey/category'
import * as CategoryItem from '@core/survey/categoryItem'
import * as CategoryLevel from '@core/survey/categoryLevel'
import { checkCloneFromSurveyDuplicate } from '@core/survey/cloneFromSurveyDuplicateCheck'
import { ExtraPropDef, type ExtraPropDefItem } from '@core/survey/extraPropDef'
import { ExtraPropDefsUpdater } from '@core/survey/extraPropDefsUpdater'
import { checkMetaItemNameNotDuplicate } from '@core/survey/metaItemNameValidator'
import * as Survey from '@core/survey/survey'
import SystemError, { StatusCodes } from '@core/systemError'
import * as Validation from '@core/validation/validation'
import * as Validator from '@core/validation/validator'
import { db, DbClient } from '@server/db/db'
import * as DbUtils from '@server/db/dbUtils'
import * as ActivityLogRepository from '@server/modules/activityLog/repository/activityLogRepository'
import * as SrsRepository from '@server/modules/geo/repository/srsRepository'
import * as SurveyRepository from '@server/modules/survey/repository/surveyRepository'
import {
  publishSurveySchemaTableProps,
  unpublishSurveySchemaTableProps,
} from '@server/modules/survey/repository/surveySchemaRepositoryUtils'
import * as CategoryValidator from '../categoryValidator'
import * as CategoryRepository from '../repository/categoryRepository'

import * as CategoryExportManager from './categoryExportManager'
import * as CategoryImportSummaryGenerator from './categoryImportSummaryGenerator'

export {
  initializeSurveyCategoryItemsIndexes,
  initializeCategoryItemIndexesForSurvey,
} from './categoryItemIndexInitializer'

// ====== VALIDATION

const _isBigCategory = async (
  { surveyId, categoryUuid }: { surveyId: number; categoryUuid: ArenaUuid },
  client: DbClient
) =>
  (await CategoryRepository.countItemsByCategoryUuid(surveyId, categoryUuid, client)) > Category.maxCategoryItemsInIndex

const _updateCategoryValidation = async (
  { surveyId, category, validation }: { surveyId: number; category: ArenaCategory; validation: ArenaValidation },
  client: DbClient
) => {
  const categoryUuid = Category.getUuid(category)
  await CategoryRepository.updateCategoryValidation(surveyId, categoryUuid, validation, client)
  return Validation.assocValidation(validation)(category as Record<string, any>)
}
const _validateCategoryFromCategories = async (
  {
    survey,
    categories,
    categoryUuid,
    validateLevels = true,
    validateItems = true,
    onProgress = null,
    stopIfFn = null,
  }: {
    survey: ArenaSurvey
    categories: Record<string, ArenaCategory>
    categoryUuid: ArenaUuid
    validateLevels?: boolean
    validateItems?: boolean
    onProgress?: ((progress: { total: number; processed: number }) => void) | null
    stopIfFn?: (() => boolean) | null
  },
  client: DbClient = db
) => {
  const surveyId = Survey.getId(survey)
  const category = A.prop(categoryUuid, categories)
  const bigCategory = await _isBigCategory({ surveyId, categoryUuid }, client)
  const items =
    (validateItems || validateLevels) && !bigCategory
      ? await CategoryRepository.fetchItemsByCategoryUuid({ surveyId, categoryUuid, draft: true }, client)
      : null

  const validation = await CategoryValidator.validateCategory({
    survey,
    categories: A.values(categories),
    category,
    bigCategory,
    items,
    validateLevels,
    validateItems,
    onProgress,
    stopIfFn,
  })
  return _updateCategoryValidation({ surveyId, category, validation }, client)
}

export const validateCategory = async (
  {
    survey,
    categoryUuid,
    validateLevels = true,
    validateItems = true,
    onProgress = null,
    stopIfFn = null,
  }: {
    survey: ArenaSurvey
    categoryUuid: ArenaUuid
    validateLevels?: boolean
    validateItems?: boolean
    onProgress?: ((progress: { total: number; processed: number }) => void) | null
    stopIfFn?: (() => boolean) | null
  },
  client: DbClient = db
) => {
  const surveyId = Survey.getId(survey)
  const categories = await CategoryRepository.fetchCategoriesAndLevelsBySurveyId(
    { surveyId, draft: true, includeValidation: true },
    client
  )
  return _validateCategoryFromCategories(
    { survey, categories, categoryUuid, validateLevels, validateItems, onProgress, stopIfFn },
    client
  )
}

const _fetchSurvey = async ({ surveyId }: { surveyId: number }, client: DbClient = db) => {
  const survey = await SurveyRepository.fetchSurveyById({ surveyId, draft: true }, client)
  const srsCodes = Survey.getSRSCodes(survey)
  const srss = await SrsRepository.fetchSRSsByCodes({ srsCodes }, client)
  return Survey.assocSrs(srss)(survey)
}

const _fetchCategory = (
  { surveyId, categoryUuid }: { surveyId: number; categoryUuid: ArenaUuid },
  client: DbClient = db
) =>
  CategoryRepository.fetchCategoryAndLevelsByUuid(
    { surveyId, categoryUuid, draft: true, includeValidation: true },
    client
  )

const _validateSpecifiedCategoryItems = async (
  {
    surveyId,
    categoryUuid,
    itemsToValidate,
  }: { surveyId: number; categoryUuid: ArenaUuid; itemsToValidate: ArenaCategoryItem[] },
  client: DbClient = db
) => {
  const draft = true

  const category = await _fetchCategory({ surveyId, categoryUuid }, client)
  const itemsCountByItemUuid = await CategoryRepository.fetchChildrenItemsCountByItemUuid(
    { surveyId, categoryUuid, draft },
    client
  )
  const validation = await CategoryValidator.validateItems({ category, itemsToValidate, itemsCountByItemUuid })

  return _updateCategoryValidation({ surveyId, category, validation }, client)
}

const _afterItemUpdate = async (
  {
    surveyId,
    categoryUuid,
    itemUuid,
    prevItem,
  }: { surveyId: number; categoryUuid: ArenaUuid; itemUuid?: ArenaUuid; prevItem: ArenaCategoryItem },
  client: DbClient = db
) => {
  const bigCategory = await _isBigCategory({ surveyId, categoryUuid }, client)
  if (!bigCategory) return _validateCategory({ surveyId, categoryUuid }, client)

  const draft = true
  const prevItemUuid = CategoryItem.getUuid(prevItem)
  const prevCode = CategoryItem.getCode(prevItem)
  const levelUuid = CategoryItem.getLevelUuid(prevItem)
  const parentUuid = CategoryItem.getParentUuid(prevItem)
  const codes = [prevCode]
  const parentItem = parentUuid
    ? await CategoryRepository.fetchItemByUuid({ surveyId, uuid: parentUuid, draft }, client)
    : null

  if (itemUuid) {
    const item = await CategoryRepository.fetchItemByUuid({ surveyId, uuid: itemUuid, draft }, client)
    const code = CategoryItem.getCode(item)
    if (prevCode !== code) {
      codes.push(code)
    }
  }
  const itemsToValidate = []
  for (const code of codes) {
    const items = /* NOSONAR */ await CategoryRepository.fetchItemsByLevelParentAndCode(
      { surveyId, levelUuid, parentUuid, code, draft },
      client
    )
    if (items.length > 0 && items.length <= Category.maxCategoryItemsInIndex) {
      itemsToValidate.push(...items)
    }
  }
  const addItemToValidate = (item) => {
    if (item && !itemsToValidate.some(CategoryItem.isEqual(item))) {
      itemsToValidate.push(item)
    }
  }
  const prevItemReloaded = await CategoryRepository.fetchItemByUuid({ surveyId, uuid: prevItemUuid, draft }, client)
  addItemToValidate(prevItemReloaded)
  addItemToValidate(parentItem)

  return _validateSpecifiedCategoryItems({ surveyId, categoryUuid, itemsToValidate }, client)
}

const _validateCategory = async (
  {
    surveyId,
    categoryUuid,
    validateLevels = true,
    validateItems = true,
  }: { surveyId: number; categoryUuid: ArenaUuid; validateLevels?: boolean; validateItems?: boolean },
  client: DbClient = db
) => {
  const survey = await _fetchSurvey({ surveyId }, client)
  return validateCategory({ survey, categoryUuid, validateLevels, validateItems }, client)
}

export const validateCategories = async (survey: ArenaSurvey, client: DbClient = db) => {
  const surveyId = Survey.getId(survey)
  const categories = await CategoryRepository.fetchCategoriesAndLevelsBySurveyId(
    { surveyId, draft: true, includeValidation: true },
    client
  )

  const categoriesValidated = await DbUtils.runQueries(
    client,
    Object.keys(categories).map(
      (categoryUuid) => () => _validateCategoryFromCategories({ survey, categories, categoryUuid }, client)
    )
  )
  return ObjectUtils.toUuidIndexedObj(categoriesValidated)
}

// ====== CREATE

// level and item extra prop names are used as export column names and in expressions: check them before saving

/**
 * Throws a bad request error if the prop value contains invalid names (category name or item extra prop names).
 * @param {!string} key - The key of the category prop.
 * @param {unknown} value - The value of the category prop.
 */
export const checkCategoryProp = (key: string, value: unknown) => {
  if (key === Category.keysProps.name) {
    Validator.checkNamesAreValid([value])
  } else if (key === Category.keysProps.itemExtraDef) {
    Validator.checkNamesAreValid(Object.keys(value ?? {}))
  }
}

/**
 * Throws a bad request error if the prop value is an invalid level name.
 * @param {!string} key - The key of the level prop.
 * @param {unknown} value - The value of the level prop.
 */
export const checkLevelProp = (key: string, value: unknown) => {
  if (key === CategoryLevel.keysProps.name) {
    Validator.checkNamesAreValid([value])
  }
}

/**
 * Throws a bad request error if the level (published or draft props) has an invalid name.
 * @param {!object} level - The level to check.
 */
export const checkLevel = (level: ArenaCategoryLevel) => {
  for (const [key, value] of ObjectUtils.getPropsAndPropsDraftEntries(level)) {
    checkLevelProp(key, value)
  }
}

const _checkCategory = (category: ArenaCategory) => {
  for (const [key, value] of ObjectUtils.getPropsAndPropsDraftEntries(category)) {
    checkCategoryProp(key, value)
  }
  for (const level of Category.getLevelsArray(category)) {
    checkLevel(level)
  }
}

/**
 * Throws a bad request error if another category in the survey has the same (draft) name; blank names are not checked.
 */
export const checkCategoryNameNotDuplicate = async (
  { surveyId, categoryUuid, name }: { surveyId: number; categoryUuid: ArenaUuid; name: unknown },
  client: DbClient = db
): Promise<void> => {
  // blank names are not checked: no need to fetch the items
  if (typeof name !== 'string' || StringUtils.isBlank(name)) return
  const categories = await CategoryRepository.fetchCategoriesBySurveyId({ surveyId, draft: true }, client)
  checkMetaItemNameNotDuplicate({
    items: categories,
    getName: Category.getName,
    name,
    uuid: categoryUuid,
    errorKey: Validation.messageKeys.categoryImport.nameDuplicate,
  })
}

const _insertLevelInTransaction = async ({
  user,
  surveyId,
  level: levelParam,
  system,
  addLogs,
  validate,
  backup,
  t,
}: {
  user: ArenaUser
  surveyId: number
  level: ArenaCategoryLevel
  system?: boolean
  addLogs?: boolean
  validate?: boolean
  backup?: boolean
  t: DbClient
}) => {
  const [level] = await DbUtils.runQueries(t, [
    () => CategoryRepository.insertLevel({ surveyId, level: levelParam, backup, client: t }),
    () => SurveyRepository.markSurveyDraft(surveyId, t),
    ...(addLogs
      ? [
          () =>
            ActivityLogRepository.insert(user, surveyId, ActivityLog.type.categoryLevelInsert, levelParam, system, t),
        ]
      : []),
  ])
  return {
    level,
    category: validate
      ? await _validateCategory({ surveyId, categoryUuid: CategoryLevel.getCategoryUuid(level) }, t)
      : null,
  }
}

export const insertLevel = (
  {
    user,
    surveyId,
    level,
    system = false,
    addLogs = true,
    validate = true,
  }: {
    user: ArenaUser
    surveyId: number
    level: ArenaCategoryLevel
    system?: boolean
    addLogs?: boolean
    validate?: boolean
  },
  client: DbClient = db
) => {
  checkLevel(level)
  return client.tx((t) => _insertLevelInTransaction({ user, surveyId, level, system, addLogs, validate, t }))
}

export const insertCategory = async (
  {
    user,
    surveyId,
    category,
    system = false,
    addLogs = true,
    validate = true,
    backup = false,
  }: {
    user: ArenaUser
    surveyId: number
    category: ArenaCategory
    system?: boolean
    addLogs?: boolean
    validate?: boolean
    backup?: boolean
  },
  client: DbClient = db
) => {
  // async: an invalid category must reject, not throw
  _checkCategory(category)
  return await client.tx(async (t) => {
    if (!backup) {
      // a backup restores a whole survey: its names were already checked in the source survey
      await checkCategoryNameNotDuplicate(
        { surveyId, categoryUuid: Category.getUuid(category), name: Category.getName(category) },
        t
      )
    }
    const [categoryDb] = await DbUtils.runQueries(t, [
      () => CategoryRepository.insertCategory({ surveyId, category, backup, client: t }),
      ...Category.getLevelsArray(category).map(
        (level) => () =>
          _insertLevelInTransaction({ user, surveyId, level, system: true, addLogs, validate, backup, t })
      ),
      () => SurveyRepository.markSurveyDraft(surveyId, t),
      ...(addLogs
        ? [() => ActivityLogRepository.insert(user, surveyId, ActivityLog.type.categoryInsert, category, system, t)]
        : []),
    ])

    return validate ? _validateCategory({ surveyId, categoryUuid: Category.getUuid(categoryDb) }, t) : categoryDb
  })
}

/**
 * Clones a category (levels and items included) from another survey into the given survey.
 * Category, level and item uuids are preserved: each survey lives in its own db schema,
 * so there is no risk of uuid collision, and levels/items can keep referencing each other as-is.
 * Levels and items are cloned with a single INSERT...SELECT statement per table, entirely on the db side,
 * to avoid loading potentially large item collections into memory.
 * @param {!object} params - The parameters.
 * @param {!object} params.user - The user performing this operation.
 * @param {!number} params.sourceSurveyId - The id of the survey the category is cloned from.
 * @param {!string} params.sourceCategoryUuid - The uuid of the category to clone.
 * @param {!number} params.targetSurveyId - The id of the survey the category is cloned into.
 * @returns {Promise<Category>} - The cloned and validated category.
 */
export const cloneCategoryFromSurvey = (
  {
    user,
    sourceSurveyId,
    sourceCategoryUuid,
    targetSurveyId,
  }: { user: ArenaUser; sourceSurveyId: number; sourceCategoryUuid: ArenaUuid; targetSurveyId: number },
  client: DbClient = db
) =>
  client.tx(async (t) => {
    const sourceCategory = await CategoryRepository.fetchCategoryAndLevelsByUuid(
      { surveyId: sourceSurveyId, categoryUuid: sourceCategoryUuid, draft: true },
      t
    )
    if (!sourceCategory) {
      throw new Error(`Category with uuid ${sourceCategoryUuid} not found in survey ${sourceSurveyId}`)
    }
    const categoryName = Category.getName(sourceCategory)

    const targetCategories = await CategoryRepository.fetchCategoriesBySurveyId(
      { surveyId: targetSurveyId, draft: true },
      t
    )
    const duplicateCheck = checkCloneFromSurveyDuplicate({
      targetSurveyItems: targetCategories,
      sourceItem: sourceCategory,
      getUuid: Category.getUuid,
      getName: Category.getName,
      uuidDuplicateErrorKey: 'validationErrors:categoryImport.uuidDuplicate',
      nameDuplicateErrorKey: 'validationErrors:categoryImport.nameDuplicate',
    })
    if (duplicateCheck) {
      throw new SystemError(duplicateCheck.key, duplicateCheck.params)
    }

    await CategoryRepository.cloneCategoryFromSurvey(
      { sourceSurveyId, targetSurveyId, categoryUuid: sourceCategoryUuid },
      t
    )

    const logContent = {
      [ActivityLog.keysContent.uuid]: sourceCategoryUuid,
      [ActivityLog.keysContent.categoryName]: categoryName,
    }
    await DbUtils.runQueries(t, [
      () => SurveyRepository.markSurveyDraft(targetSurveyId, t),
      () => ActivityLogRepository.insert(user, targetSurveyId, ActivityLog.type.categoryInsert, logContent, false, t),
    ])

    return _validateCategory({ surveyId: targetSurveyId, categoryUuid: sourceCategoryUuid }, t)
  })

export const insertItem = (
  user: ArenaUser,
  surveyId: number,
  categoryUuid: ArenaUuid,
  itemParam: ArenaCategoryItem,
  client: DbClient = db
) =>
  client.tx(async (t) => {
    const parentUuid = CategoryItem.getParentUuid(itemParam)
    const itemsCountPrev = await CategoryRepository.countItemsByParentUuid(
      { surveyId, categoryUuid, parentUuid, draft: true },
      t
    )
    const itemToInsert = CategoryItem.assocProp({ key: CategoryItem.keysProps.index, value: itemsCountPrev })(itemParam)
    const logContent = { ...itemToInsert, [ActivityLog.keysContent.categoryUuid]: categoryUuid }
    const [item] = await DbUtils.runQueries(t, [
      () => CategoryRepository.insertItem(surveyId, itemToInsert, t),
      () => SurveyRepository.markSurveyDraft(surveyId, t),
      () => ActivityLogRepository.insert(user, surveyId, ActivityLog.type.categoryItemInsert, logContent, false, t),
    ])
    const itemUuid = CategoryItem.getUuid(item)
    const category = await _afterItemUpdate({ surveyId, categoryUuid, itemUuid, prevItem: item }, t)
    return { category, item }
  })

/**
 * Bulk insert of category items.
 * Items can belong to different categories and validation is not performed.
 * @param {!object} user - The user performing this operation.
 * @param {!any} items - Category items to be inserted.
 * @returns {Promise<*>} - The result promise (void).
 */
export const insertItems = (user: ArenaUser, surveyId: number, items: ArenaCategoryItem[], client: DbClient = db) =>
  client.tx(async (t) => {
    const activityLogs = items.map((item) => ActivityLog.newActivity(ActivityLog.type.categoryItemInsert, item, true))
    await DbUtils.runQueries(t, [
      () => CategoryRepository.insertItems({ surveyId, items }, t),
      () => SurveyRepository.markSurveyDraft(surveyId, t),
      () => ActivityLogRepository.insertMany(user, surveyId, activityLogs, t),
    ])
  })

export const { createImportSummaryFromStream } = CategoryImportSummaryGenerator

export const createImportSummary = async ({
  surveyId,
  filePath,
  fileFormat,
}: {
  surveyId: number
  filePath: string
  fileFormat: string
}) => {
  const surveyInfo = await SurveyRepository.fetchSurveyById({ surveyId, draft: true })
  const defaultLang = Survey.getDefaultLanguage(surveyInfo)
  try {
    return { summary: await CategoryImportSummaryGenerator.createImportSummary({ filePath, fileFormat, defaultLang }) }
  } catch (error) {
    return { error: error.toJSON?.() ?? error.toString() }
  }
}

// ====== READ
export const {
  countCategories,
  countItemsBySurveyId,
  countItemsByCategoryUuid,
  fetchCategoriesBySurveyId,
  fetchCategoriesAndLevelsBySurveyId,
  fetchCategoryAndLevelsByUuid,
  countItemsByParentUuid,
  fetchItemsByParentUuid,
  countItemsByLevelIndex,
  fetchItemsByLevelIndex,
  fetchItemsByCategoryUuid,
  fetchItemsCountIndexedByCategoryUuid,
  fetchChildrenItemsCountByItemUuid,
  insertItems: insertItemsInBatch,
} = CategoryRepository

export const { exportCategoryToStream } = CategoryExportManager

// ====== UPDATE

const allCategoryRelatedTables = ['category', 'category_level', 'category_item']

export const publishProps = (surveyId: number, langsDeleted: string[], client: DbClient = db) =>
  client.tx((t) =>
    DbUtils.runQueries(t, [
      ...allCategoryRelatedTables.map((table) => () => publishSurveySchemaTableProps(surveyId, table, t)),
      () => CategoryRepository.markCategoriesPublishedBySurveyId(surveyId, t),
      ...langsDeleted.map((langDeleted) => () => CategoryRepository.deleteItemLabels(surveyId, langDeleted, t)),
    ])
  )

export const unpublishProps = (surveyId: number, client: DbClient = db) =>
  client.tx((t) =>
    DbUtils.runQueries(t, [
      ...allCategoryRelatedTables.map((table) => () => unpublishSurveySchemaTableProps(surveyId, table, t)),
      () => CategoryRepository.markCategoriesUnpublishedBySurveyId(surveyId, t),
    ])
  )

export const updateCategoryProp = async (
  {
    user,
    surveyId,
    categoryUuid,
    key,
    value,
    system = false,
  }: { user: ArenaUser; surveyId: number; categoryUuid: ArenaUuid; key: string; value: unknown; system?: boolean },
  client: DbClient = db
) => {
  // async: an invalid prop must reject, not throw
  checkCategoryProp(key, value)
  return await client.tx(async (t) => {
    if (key === Category.keysProps.name) {
      await checkCategoryNameNotDuplicate({ surveyId, categoryUuid, name: value }, t)
    }
    await DbUtils.runQueries(t, [
      () => CategoryRepository.updateCategoryProp(surveyId, categoryUuid, key, value, t),
      () => SurveyRepository.markSurveyDraft(surveyId, t),
      () =>
        ActivityLogRepository.insert(
          user,
          surveyId,
          ActivityLog.type.categoryPropUpdate,
          {
            [ActivityLog.keysContent.uuid]: categoryUuid,
            [ActivityLog.keysContent.key]: key,
            [ActivityLog.keysContent.value]: value,
          },
          system,
          t
        ),
    ])
    const validateLevels = false
    const validateItems = [Category.keysProps.itemExtraDef].includes(key)
    return _validateCategory({ surveyId, categoryUuid, validateLevels, validateItems }, t)
  })
}

const _updateCategoryItemsExtraDef = async (
  {
    surveyId,
    categoryUuid,
    name,
    itemExtraDef,
    deleted,
  }: { surveyId: number; categoryUuid: ArenaUuid; name: string; itemExtraDef: ExtraPropDefItem; deleted: boolean },
  t: DbClient
) => {
  const items = await CategoryRepository.fetchItemsByCategoryUuid({ surveyId, categoryUuid, draft: true }, t)
  const itemsUpdated = items.reduce((acc, item) => {
    if (A.isNil(CategoryItem.getExtraProp(name)(item))) {
      return acc
    }
    const itemUpdated = deleted
      ? CategoryItem.dissocExtraProp(name)(item)
      : CategoryItem.renameExtraProp({ nameOld: name, nameNew: ExtraPropDef.getName(itemExtraDef) })(item)

    return [...acc, itemUpdated]
  }, [])

  if (itemsUpdated.length > 0) {
    await CategoryRepository.updateItemsProps({ surveyId, items: itemsUpdated }, t)
  }
}

export const updateCategoryItemExtraDefItem = (
  {
    user,
    surveyId,
    categoryUuid,
    name,
    itemExtraDef = null,
    deleted = false,
  }: {
    user: ArenaUser
    surveyId: number
    categoryUuid: ArenaUuid
    name: string
    itemExtraDef?: ExtraPropDefItem
    deleted?: boolean
  },
  client: DbClient = db
) =>
  client.tx(async (t) => {
    const category = await _fetchCategory({ surveyId, categoryUuid }, t)

    const extraPropDefs = Category.getItemExtraDef(category)
    const itemExtraDefsToStore = await ExtraPropDefsUpdater.updateOrDeleteExtraDef({
      extraPropDefs,
      propName: name,
      extraPropDef: itemExtraDef,
      deleted,
    })
    // update category items
    if (deleted || name !== ExtraPropDef.getName(itemExtraDef)) {
      await _updateCategoryItemsExtraDef({ surveyId, categoryUuid, name, itemExtraDef, deleted }, t)
    }

    return updateCategoryProp(
      { user, surveyId, categoryUuid, key: Category.keysProps.itemExtraDef, value: itemExtraDefsToStore, system: true },
      t
    )
  })

export const updateLevelProp = (
  user: ArenaUser,
  surveyId: number,
  categoryUuid: ArenaUuid,
  levelUuid: ArenaUuid,
  key: string,
  value: unknown,
  client: DbClient = db
) =>
  client.tx(async (t) => {
    checkLevelProp(key, value)
    const [level] = await DbUtils.runQueries(t, [
      () => CategoryRepository.updateLevelProp(surveyId, levelUuid, key, value, t),
      () => SurveyRepository.markSurveyDraft(surveyId, t),
      () =>
        ActivityLogRepository.insert(
          user,
          surveyId,
          ActivityLog.type.categoryLevelPropUpdate,
          {
            [ActivityLog.keysContent.uuid]: levelUuid,
            [ActivityLog.keysContent.categoryUuid]: categoryUuid,
            [ActivityLog.keysContent.key]: key,
            [ActivityLog.keysContent.value]: value,
          },
          false,
          t
        ),
    ])

    return { level, category: await _validateCategory({ surveyId, categoryUuid, validateItems: false }, t) }
  })

const _newCategoryItemUpdateLogActivity = (
  categoryUuid: ArenaUuid,
  item: ArenaCategoryItem,
  key: string,
  value: unknown,
  system: boolean
) =>
  ActivityLog.newActivity(
    ActivityLog.type.categoryItemPropUpdate,
    {
      [ActivityLog.keysContent.uuid]: CategoryItem.getUuid(item),
      [ActivityLog.keysContent.code]: CategoryItem.getCode(item),
      [ActivityLog.keysContent.categoryUuid]: categoryUuid,
      [ActivityLog.keysContent.levelUuid]: CategoryItem.getLevelUuid(item),
      [ActivityLog.keysContent.key]: key,
      [ActivityLog.keysContent.value]: value,
    },
    system
  )

export const updateItemProp = (
  user: ArenaUser,
  surveyId: number,
  categoryUuid: ArenaUuid,
  itemUuid: ArenaUuid,
  key: string,
  value: unknown,
  client: DbClient = db
) =>
  client.tx(async (t) => {
    const prevItem = await CategoryRepository.fetchItemByUuid({ surveyId, uuid: itemUuid, draft: true }, t)
    const item = await CategoryRepository.updateItemProp(surveyId, itemUuid, key, value, t)
    await DbUtils.runQueries(t, [
      () => SurveyRepository.markSurveyDraft(surveyId, t),
      () =>
        ActivityLogRepository.insertMany(
          user,
          surveyId,
          [_newCategoryItemUpdateLogActivity(categoryUuid, item, key, value, false)],
          t
        ),
    ])
    const shouldValidate = [CategoryItem.keysProps.code, CategoryItem.keysProps.extra].includes(key)
    const categoryUpdated = shouldValidate
      ? await _afterItemUpdate({ surveyId, categoryUuid, itemUuid, prevItem }, t)
      : await _fetchCategory({ surveyId, categoryUuid }, t)

    return { item, category: categoryUpdated }
  })

export const updateItemsProps = (
  user: ArenaUser,
  surveyId: number,
  categoryUuid: ArenaUuid,
  items: ArenaCategoryItem[],
  client: DbClient = db
) =>
  client.tx(async (t) => {
    const logActivities = items.map((item) =>
      _newCategoryItemUpdateLogActivity(categoryUuid, item, CategoryItem.keys.props, CategoryItem.getProps(item), true)
    )
    await DbUtils.runQueries(t, [
      () => SurveyRepository.markSurveyDraft(surveyId, t),
      () => ActivityLogRepository.insertMany(user, surveyId, logActivities, t),
      () => CategoryRepository.updateItemsProps({ surveyId, items }, t),
    ])
  })

export const updateItemsIndex = (
  {
    user,
    surveyId,
    categoryUuid,
    indexByUuid,
    parentUuid = null,
  }: {
    user: ArenaUser
    surveyId: number
    categoryUuid: ArenaUuid
    indexByUuid: Record<ArenaUuid, number>
    parentUuid?: ArenaUuid
  },
  client: DbClient = db
) =>
  client.tx(async (t) => {
    const items = await CategoryRepository.fetchItemsByParentUuid(
      { surveyId, categoryUuid, parentUuid, draft: true },
      t
    )
    const itemsByUuid = ObjectUtils.toUuidIndexedObj(items)
    const indexByUuidEntries = Object.entries(indexByUuid)
    const itemsUpdated = []
    const logActivities = []
    for (const [itemUuid, index] of indexByUuidEntries) {
      const item = itemsByUuid[itemUuid]
      const prevIndex = CategoryItem.getIndex(item)
      if (prevIndex !== index) {
        const itemUpdated = CategoryItem.assocProp({ key: CategoryItem.keysProps.index, value: index })(item)
        itemsUpdated.push(itemUpdated)
        logActivities.push(
          _newCategoryItemUpdateLogActivity(
            categoryUuid,
            itemUpdated,
            CategoryItem.keys.props,
            CategoryItem.getProps(itemUpdated),
            true
          )
        )
      }
    }
    await DbUtils.runQueries(t, [
      () => SurveyRepository.markSurveyDraft(surveyId, t),
      () => ActivityLogRepository.insertMany(user, surveyId, logActivities, t),
      () => CategoryRepository.updateItemsProps({ surveyId, items: itemsUpdated }, t),
    ])
  })

export const cleanupCategory = (
  { user, surveyId, categoryUuid }: { user: ArenaUser; surveyId: number; categoryUuid: ArenaUuid },
  client: DbClient = db
) =>
  client.tx(async (t) => {
    const category = await _fetchCategory({ surveyId, categoryUuid }, t)
    const levels = Category.getLevelsArray(category)
    const firstLevel = levels[0]

    // delete category, if empty
    const categoryIsEmpty =
      StringUtils.isBlank(Category.getName(category)) &&
      (await CategoryRepository.countItemsByLevelUuid({ surveyId, levelUuid: firstLevel.uuid })) === 0
    if (categoryIsEmpty) {
      await deleteCategory(user, surveyId, categoryUuid, t)
      return { deleted: true }
    }

    // delete empty levels
    let followingLevelIsNotEmpty = true
    let updated = false
    const levelsToCheck = levels.slice(1)
    levelsToCheck.reverse()

    for (const level of levelsToCheck) {
      if (followingLevelIsNotEmpty) {
        if (/* NOSONAR */ (await CategoryRepository.countItemsByLevelUuid({ surveyId, levelUuid: level.uuid })) === 0) {
          await deleteLevel(user, surveyId, categoryUuid, level.uuid) // NOSONAR
          updated = true
        } else {
          // breaks the loop
          followingLevelIsNotEmpty = false
        }
      }
    }
    return { updated }
  })

export const convertCategoryToReportingData = (
  { user, surveyId, categoryUuid }: { user: ArenaUser; surveyId: number; categoryUuid: ArenaUuid },
  client: DbClient = db
) =>
  client.tx(async (t) => {
    const category = await _fetchCategory({ surveyId, categoryUuid }, t)

    // mark as reporting data
    let categoryUpdated = Category.assocProp({ key: Category.keysProps.reportingData, value: true })(category)

    await CategoryRepository.updateCategoryProp(surveyId, categoryUuid, Category.keysProps.reportingData, true, t)

    // add 'area' extra def
    const itemExtraDef = Category.getItemExtraDef(categoryUpdated)
    const itemExtraDefUpdated = {
      ...itemExtraDef,
      [Category.reportingDataItemExtraDefKeys.area]: ExtraPropDef.newItem({
        dataType: ExtraPropDef.dataTypes.number,
        index: Object.values(itemExtraDef).length,
        locked: true,
      }),
    }
    categoryUpdated = Category.assocItemExtraDef(itemExtraDefUpdated)(categoryUpdated)

    await CategoryRepository.updateCategoryProp(
      surveyId,
      categoryUuid,
      Category.keysProps.itemExtraDef,
      itemExtraDefUpdated,
      t
    )

    // update levels name
    const levels = Category.getLevelsArray(category)

    const levelsUpdated = await DbUtils.runQueries(
      t,
      levels.map((level, index) => async () => {
        const levelNameNew = `level_${index + 1}`
        await CategoryRepository.updateLevelProp(
          surveyId,
          CategoryLevel.getUuid(level),
          CategoryLevel.keysProps.name,
          levelNameNew,
          t
        )
        return CategoryLevel.assocProp({ key: CategoryLevel.keysProps.name, value: levelNameNew })(level)
      })
    )
    categoryUpdated = Category.assocLevelsArray(levelsUpdated)(categoryUpdated)

    await DbUtils.runQueries(t, [
      () => SurveyRepository.markSurveyDraft(surveyId, t),
      () =>
        ActivityLogRepository.insert(
          user,
          surveyId,
          ActivityLog.type.categoryConvertToReportingData,
          { [ActivityLog.keysContent.uuid]: categoryUuid },
          false,
          t
        ),
    ])
    return categoryUpdated
  })

const locationExtraPropName = Category.locationItemExtraDefName

/**
 * Adds the 'location' (geometry point) item extra prop def to the specified category, if it doesn't already have
 * one of that exact type, updating the category in the DB accordingly. A pre-existing 'location' extra prop def
 * of a different data type is overwritten (fixed) in place, keeping its original index, rather than being treated
 * as already satisfying the requirement - otherwise the category would never satisfy Category.hasLocationExtraProp
 * and the conversion would keep being offered as a no-op.
 * @param {!object} params - The parameters object.
 * @param {!number} params.surveyId - The id of the survey the category belongs to.
 * @param {!string} params.categoryUuid - The uuid of the category to update.
 * @param {!object} params.category - The category to update.
 * @param {boolean} [params.locked] - Whether the added extra prop def must be locked (not editable by the user).
 * @param {!object} t - The DB transaction/client.
 * @returns {Promise<object>} The updated category (the same one, if the extra prop def was already there).
 */
const _addLocationItemExtraDefIfMissing = async (
  {
    surveyId,
    categoryUuid,
    category,
    locked = true,
  }: { surveyId: number; categoryUuid: ArenaUuid; category: ArenaCategory; locked?: boolean },
  t: DbClient
) => {
  if (Category.hasLocationExtraProp(category)) {
    // already has a 'location' extra prop of type geometryPoint; nothing to add
    return category
  }
  const itemExtraDef = Category.getItemExtraDef(category)
  const existingLocationDef = itemExtraDef[locationExtraPropName]
  const index = existingLocationDef ? ExtraPropDef.getIndex(existingLocationDef) : Object.values(itemExtraDef).length
  const itemExtraDefUpdated = {
    ...itemExtraDef,
    [locationExtraPropName]: ExtraPropDef.newItem({
      dataType: ExtraPropDef.dataTypes.geometryPoint,
      index,
      locked,
    }),
  }
  await CategoryRepository.updateCategoryProp(
    surveyId,
    categoryUuid,
    Category.keysProps.itemExtraDef,
    itemExtraDefUpdated,
    t
  )
  return Category.assocItemExtraDef(itemExtraDefUpdated)(category)
}

export const convertCategoryToGeoPackage = (
  {
    user,
    surveyId,
    categoryUuid,
    locked = true,
  }: { user: ArenaUser; surveyId: number; categoryUuid: ArenaUuid; locked?: boolean },
  client: DbClient = db
) =>
  client.tx(async (t) => {
    const category = await _fetchCategory({ surveyId, categoryUuid }, t)

    const categoryUpdated = await _addLocationItemExtraDefIfMissing({ surveyId, categoryUuid, category, locked }, t)
    if (categoryUpdated === category) {
      // nothing changed: category already had a 'location' extra prop
      return category
    }

    await DbUtils.runQueries(t, [
      () => SurveyRepository.markSurveyDraft(surveyId, t),
      () =>
        ActivityLogRepository.insert(
          user,
          surveyId,
          ActivityLog.type.categoryConvertToGeoPackage,
          { [ActivityLog.keysContent.uuid]: categoryUuid },
          false,
          t
        ),
    ])
    return categoryUpdated
  })

export const convertCategoryToSamplingPointData = (
  {
    user,
    surveyId,
    categoryUuid,
    locked = true,
  }: { user: ArenaUser; surveyId: number; categoryUuid: ArenaUuid; locked?: boolean },
  client: DbClient = db
) =>
  client.tx(async (t) => {
    const category = await _fetchCategory({ surveyId, categoryUuid }, t)

    if (Category.getName(category) !== Category.samplingPointDataCategoryName) {
      const categories = await CategoryRepository.fetchCategoriesBySurveyId({ surveyId, draft: true }, t)
      const hasDuplicate = categories.some(
        (otherCategory) =>
          Category.getUuid(otherCategory) !== categoryUuid &&
          Category.getName(otherCategory) === Category.samplingPointDataCategoryName
      )
      if (hasDuplicate) {
        throw new SystemError(
          'validationErrors:category.samplingPointDataCategoryAlreadyExists',
          {},
          StatusCodes.BAD_REQUEST
        )
      }
    }

    const categoryUpdated = Category.assocProp({
      key: Category.keysProps.name,
      value: Category.samplingPointDataCategoryName,
    })(category)
    await CategoryRepository.updateCategoryProp(
      surveyId,
      categoryUuid,
      Category.keysProps.name,
      Category.samplingPointDataCategoryName,
      t
    )

    await _addLocationItemExtraDefIfMissing({ surveyId, categoryUuid, category: categoryUpdated, locked }, t)

    await DbUtils.runQueries(t, [
      () => SurveyRepository.markSurveyDraft(surveyId, t),
      () =>
        ActivityLogRepository.insert(
          user,
          surveyId,
          ActivityLog.type.categoryConvertToSamplingPointData,
          { [ActivityLog.keysContent.uuid]: categoryUuid },
          false,
          t
        ),
    ])
    return _validateCategory({ surveyId, categoryUuid }, t)
  })

// ====== DELETE
export const deleteCategory = (user: ArenaUser, surveyId: number, categoryUuid: ArenaUuid, client: DbClient = db) =>
  client.tx(async (t) => {
    const category = await CategoryRepository.deleteCategory(surveyId, categoryUuid, t)

    const logContent = {
      [ActivityLog.keysContent.uuid]: categoryUuid,
      [ActivityLog.keysContent.categoryName]: Category.getName(category),
    }

    await DbUtils.runQueries(t, [
      () => SurveyRepository.markSurveyDraft(surveyId, t),
      () => ActivityLogRepository.insert(user, surveyId, ActivityLog.type.categoryDelete, logContent, false, t),
    ])

    return null
  })

export const deleteLevel = (
  user: ArenaUser,
  surveyId: number,
  categoryUuid: ArenaUuid,
  levelUuid: ArenaUuid,
  client: DbClient = db
) =>
  client.tx(async (t) => {
    const levelDeleted = await CategoryRepository.deleteLevel(surveyId, levelUuid, t)

    const logContent = {
      [ActivityLog.keysContent.uuid]: levelUuid,
      [ActivityLog.keysContent.index]: CategoryLevel.getIndex(levelDeleted),
      [ActivityLog.keysContent.categoryUuid]: categoryUuid,
    }

    await DbUtils.runQueries(t, [
      () => SurveyRepository.markSurveyDraft(surveyId, t),
      () => ActivityLogRepository.insert(user, surveyId, ActivityLog.type.categoryLevelDelete, logContent, false, t),
    ])

    return _validateCategory({ surveyId, categoryUuid }, t)
  })

/**
 * Deletes all levels without items.
 * Category validation is not performed.
 * @param {!object} user - The user performing this operation.
 * @param {!object} category - The category to filter by.
 * @returns {Promise<Category>} - Category with updated levels.
 */
export const deleteLevelsEmptyByCategory = (
  user: ArenaUser,
  surveyId: number,
  category: ArenaCategory,
  client: DbClient = db
) =>
  client.tx(async (t) => {
    const levels = Category.getLevelsArray(category)
    const levelUuidsDeleted = await CategoryRepository.deleteLevelsEmptyByCategory(
      surveyId,
      Category.getUuid(category),
      t
    )
    const logActivities = levelUuidsDeleted.map((uuid) =>
      ActivityLog.newActivity(ActivityLog.type.categoryLevelDelete, { [ActivityLog.keysContent.uuid]: uuid }, true)
    )
    await DbUtils.runQueries(t, [
      () => ActivityLogRepository.insertMany(user, surveyId, logActivities, t),
      () => SurveyRepository.markSurveyDraft(surveyId, t),
    ])
    const levelsUpdated = A.reject((level) => A.includes(CategoryLevel.getUuid(level), levelUuidsDeleted))(levels)
    return Category.assocLevelsArray(levelsUpdated)(category)
  })

/**
 * Deletes all levels and creates new ones with the specified names.
 * Category validation is not performed.
 * @param {!object} user - The user performing this operation.
 * @param {!object} category - The category of interest.
 * @param {string[]} levelNamesNew - Array of new level names.
 * @returns {Promise<Category>} - Category with updated levels.
 */
export const replaceLevels = (
  user: ArenaUser,
  surveyId: number,
  category: ArenaCategory,
  levelNamesNew: string[],
  client: DbClient = db
) =>
  client.tx(async (t) => {
    const categoryUuid = Category.getUuid(category)
    const levelsNew = levelNamesNew.map((levelName, index) =>
      Category.newLevel(category, { [CategoryLevel.keysProps.name]: levelName }, index)
    )
    const logContent = { [ActivityLog.keysContent.uuid]: categoryUuid }
    await DbUtils.runQueries(t, [
      () => CategoryRepository.deleteLevelsByCategory(surveyId, categoryUuid, t),
      () => ActivityLogRepository.insert(user, surveyId, ActivityLog.type.categoryLevelsDelete, logContent, true, t),
      ...levelsNew.map((level) => () => _insertLevelInTransaction({ user, surveyId, level, system: true, t })),
      () => SurveyRepository.markSurveyDraft(surveyId, t),
    ])
    return Category.assocLevelsArray(levelsNew)(category)
  })

export const deleteItem = (
  user: ArenaUser,
  surveyId: number,
  categoryUuid: ArenaUuid,
  itemUuid: ArenaUuid,
  client: DbClient = db
) =>
  client.tx(async (t) => {
    // Fetch the item before deletion to get its index and parent
    const itemToDelete = await CategoryRepository.fetchItemByUuid({ surveyId, uuid: itemUuid, draft: true }, t)
    const deletedIndex = CategoryItem.getIndex(itemToDelete)
    const parentUuid = CategoryItem.getParentUuid(itemToDelete)

    // Delete the item
    const item = await CategoryRepository.deleteItem(surveyId, itemUuid, t)
    const levelUuid = CategoryItem.getLevelUuid(item)
    const code = CategoryItem.getCode(item)
    const logContent = {
      [ActivityLog.keysContent.uuid]: itemUuid,
      [ActivityLog.keysContent.categoryUuid]: categoryUuid,
      [ActivityLog.keysContent.levelUuid]: levelUuid,
      [ActivityLog.keysContent.code]: code,
    }

    // Update indexes of sibling items that come after the deleted item
    const siblingItems = await CategoryRepository.fetchItemsByParentUuid(
      { surveyId, categoryUuid, parentUuid, draft: true },
      t
    )

    const itemsToUpdate = []
    const logActivities = []

    for (const siblingItem of siblingItems) {
      const siblingIndex = CategoryItem.getIndex(siblingItem)
      if (siblingIndex > deletedIndex) {
        const newIndex = siblingIndex - 1
        const itemUpdated = CategoryItem.assocProp({ key: CategoryItem.keysProps.index, value: newIndex })(siblingItem)
        itemsToUpdate.push(itemUpdated)
        logActivities.push(
          _newCategoryItemUpdateLogActivity(
            categoryUuid,
            itemUpdated,
            CategoryItem.keys.props,
            CategoryItem.getProps(itemUpdated),
            true
          )
        )
      }
    }

    await DbUtils.runQueries(t, [
      () => SurveyRepository.markSurveyDraft(surveyId, t),
      () => ActivityLogRepository.insert(user, surveyId, ActivityLog.type.categoryItemDelete, logContent, false, t),
      ...(itemsToUpdate.length > 0
        ? [
            () => ActivityLogRepository.insertMany(user, surveyId, logActivities, t),
            () => CategoryRepository.updateItemsProps({ surveyId, items: itemsToUpdate }, t),
          ]
        : []),
    ])

    return _afterItemUpdate({ surveyId, categoryUuid, prevItem: item }, t)
  })

export const deleteItems = async (
  {
    user,
    surveyId,
    categoryUuid,
    items,
  }: { user: ArenaUser; surveyId: number; categoryUuid: ArenaUuid; items: ArenaCategoryItem[] },
  t: DbClient = db
) => {
  const activities = items.map((item) => {
    const logContent = {
      [ActivityLog.keysContent.uuid]: CategoryItem.getUuid(item),
      [ActivityLog.keysContent.categoryUuid]: categoryUuid,
      [ActivityLog.keysContent.levelUuid]: CategoryItem.getLevelUuid(item),
      [ActivityLog.keysContent.code]: CategoryItem.getCode(item),
    }
    return ActivityLog.newActivity(ActivityLog.type.categoryItemDelete, logContent)
  })
  await DbUtils.runQueries(t, [
    () => SurveyRepository.markSurveyDraft(surveyId, t),
    () => ActivityLogRepository.insertMany(user, surveyId, activities, t),
    () => CategoryRepository.deleteItems(surveyId, items.map(CategoryItem.getUuid), t),
  ])
}
