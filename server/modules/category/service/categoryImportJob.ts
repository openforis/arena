import * as fs from 'node:fs'

import type { ArenaCategory, ArenaCategoryItem, ArenaSurvey } from '@openforis/arena-core'
import { Objects, Points } from '@openforis/arena-core'

import * as ActivityLog from '@common/activityLog/activityLog'
import * as A from '@core/arena'
import * as StringUtils from '@core/stringUtils'
import * as Category from '@core/survey/category'
import * as CategoryImportSummary from '@core/survey/categoryImportSummary'
import * as CategoryLevel from '@core/survey/categoryLevel'
import { type ExtraPropDataType, ExtraPropDef, type ExtraPropDefItems } from '@core/survey/extraPropDef'
import type { ItemImage } from '@core/survey/itemImage'
import * as ItemImageUtils from '@core/survey/itemImage'
import * as Survey from '@core/survey/survey'
import * as SurveyFile from '@core/survey/surveyFile'
import * as Validation from '@core/validation/validation'
import * as ValidationResult from '@core/validation/validationResult'
import Job from '@server/job/job'
import * as ActivityLogManager from '@server/modules/activityLog/manager/activityLogManager'
import { ItemImagesImporter, ItemImagesImportZip } from '@server/modules/survey/manager/itemImagesImporter'
import * as SurveyManager from '@server/modules/survey/manager/surveyManager'
import * as CategoryImportFlatDataParser from '../manager/categoryImportFlatDataParser'
import * as CategoryManager from '../manager/categoryManager'

import * as CategoryImportJobParams from './categoryImportJobParams'
import CategoryItemsUpdater, { fetchItemImagesByCodes } from './categoryItemsUpdater'
import { CategoryValidationJob } from './categoryValidationJob'

const toNumber = (value: unknown) => Number(typeof value === 'string' ? value.replaceAll(',', '') : value)

const extraPropProcessorByDataType = {
  [ExtraPropDef.dataTypes.number]: ({ value }) => {
    const parsedValue = toNumber(value)
    if (Number.isFinite(parsedValue)) {
      return { valid: true, valueProcessed: parsedValue }
    }
    return { valid: false, errorKey: Validation.messageKeys.categoryEdit.itemExtraPropInvalidNumber }
  },
  [ExtraPropDef.dataTypes.geometryPoint]: ({ value, srsIndex }) => {
    const point = Points.parse(value)
    if (!point || !Points.isValid(point, srsIndex)) {
      return { valid: false, errorKey: Validation.messageKeys.categoryEdit.itemExtraPropInvalidGeometryPoint }
    }
    return { valid: true, valueProcessed: value }
  },
}

export class CategoryImportInternalJob extends Job {
  category: ArenaCategory
  itemsByCodes: { [codes: string]: ArenaCategoryItem }
  itemsUpdater: CategoryItemsUpdater | null
  itemImagesByCodes: Record<string, ItemImage[]> = {}
  // set when importing a ZIP file with the item images
  itemImagesImporter: ItemImagesImporter | null = null
  srsIndex: { [srsCode: string]: unknown } | null
  summary: CategoryImportSummary.CategoryImportSummary
  survey: ArenaSurvey | null
  totalItemsInserted: number

  constructor(params, type = 'CategoryImportInternalJob') {
    super(type, params)

    this.survey = null
    this.summary = null
    this.itemsByCodes = {} // Cache of category items by ancestor codes
    this.category = null
    this.totalItemsInserted = 0
    this.srsIndex = null

    this.itemsUpdater = null
  }

  async onStart() {
    await super.onStart()

    this.survey =
      this.contextSurvey ?? (await SurveyManager.fetchSurveyById({ surveyId: this.surveyId, draft: true }, this.tx))
    const surveyInfo = Survey.getSurveyInfo(this.survey)
    this.srsIndex = Survey.getSRSIndex(surveyInfo)

    // 1. initialize summary (get it from params by default)
    this.summary = await this.getOrCreateSummary()
    this.logDebug('summary', this.summary)
  }

  async execute() {
    // 2. fetch or create category
    this.category = await this._fetchOrCreateCategory()

    await this.logCategoryImportActivity()

    // images are not in the import file: keep the ones of the items with the same codes (draft items are deleted)
    this.itemImagesByCodes = await fetchItemImagesByCodes({
      surveyId: this.surveyId,
      categoryUuid: Category.getUuid(this.category),
      tx: this.tx,
    })

    // 3. import levels
    await this._importLevels()
    // 4. import item extra def
    await this._importItemExtraDef()
    // 5. read items from csv file
    await this._importItems()

    if (this.total === 0) {
      // Error: empty file
      this._addError(Validation.messageKeys.categoryImport.emptyFile)
      await this.setStatusFailed()
    } else if (this.hasErrors()) {
      // Errors found in csv rows
      this.logDebug(`${Object.keys(this.errors).length} errors found`)
      await this.setStatusFailed()
    } else if (await this.itemsUpdater.flush()) {
      // 6. no errors found, remaining items inserted
      this.incrementProcessedItems()
      this.logDebug(`${this.totalItemsInserted} items inserted`)
      // 7. initialize category item indexes etc.
      await this.afterCategoryImport()
    } else {
      await this.setStatusFailed()
    }
  }

  async afterCategoryImport() {
    const { category: categoryPlain, surveyId, tx } = this
    const categoryUuid = Category.getUuid(categoryPlain)
    const category = await CategoryManager.fetchCategoryAndLevelsByUuid({ surveyId, categoryUuid, draft: true }, tx)
    await CategoryManager.initializeSurveyCategoryItemsIndexes({ surveyId, category }, tx)
  }

  async logCategoryImportActivity() {
    await ActivityLogManager.insert(
      this.user,
      this.surveyId,
      ActivityLog.type.categoryImport,
      { uuid: Category.getUuid(this.category) },
      false,
      this.tx
    )
  }

  async beforeSuccess() {
    await super.beforeSuccess()
    this.setContext({
      survey: this.survey,
      category: this.category,
    })
  }

  // Start of methods that can be overridden by subclasses
  createReadStream() {
    return Promise.resolve(fs.createReadStream(CategoryImportSummary.getFilePath(this.summary)))
  }

  getOrCreateSummary() {
    return Promise.resolve(CategoryImportJobParams.getSummary(this.params))
  }

  extractItemExtraDef() {
    const items = CategoryImportSummary.getItems(this.summary)

    const extraDefs: ExtraPropDefItems = {}
    let index = 0
    for (const item of items) {
      if (CategoryImportSummary.isItemExtra(item)) {
        const itemKey = CategoryImportSummary.getItemKey(item)
        extraDefs[itemKey] = ExtraPropDef.newItem({
          dataType: CategoryImportSummary.getItemDataType(item) as ExtraPropDataType,
          index,
        })
        index++
      }
    }
    return extraDefs
  }

  extractItemExtraProps(extra) {
    const { category, srsIndex } = this
    const itemExtraDef = Category.getItemExtraDef(category)
    if (!itemExtraDef || !extra) return {}

    const result = extra // do side effect on passed extra object

    for (const [key, extraPropDef] of Object.entries(itemExtraDef)) {
      const extraPropValue = extra[key]
      if (Objects.isEmpty(extraPropValue)) {
        delete result[key]
        continue
      }
      const processExtraProp = extraPropProcessorByDataType[extraPropDef.dataType]
      if (processExtraProp) {
        const { valid, valueProcessed, errorKey } = processExtraProp({ value: extraPropValue, srsIndex })
        if (valid) {
          result[key] = valueProcessed
        } else {
          this._addError(errorKey, { key, value: extraPropValue })
        }
      }
    }
    return result
  }

  // End of methods that can be overridden by subclasses

  _fetchOrCreateCategory() {
    const { surveyId, user, tx } = this
    const categoryUuid = CategoryImportJobParams.getCategoryUuid(this.params)
    if (categoryUuid) {
      return CategoryManager.fetchCategoryAndLevelsByUuid(
        {
          surveyId,
          categoryUuid,
          draft: true,
          includeValidation: false,
        },
        tx
      )
    }
    const category = Category.newCategory({
      [Category.keysProps.name]: CategoryImportJobParams.getCategoryName(this.params),
    })
    return CategoryManager.insertCategory({ user, surveyId, category, system: true }, tx)
  }

  async _importLevels() {
    this.logDebug('importing levels')

    const { category, surveyId, summary, user, tx } = this

    const levelNames = CategoryImportSummary.getLevelNames(summary)

    if (Category.isPublished(category)) {
      await this._updateExistingLevels()
    } else {
      this.logDebug('draft category: replacing levels')
      // Delete existing levels and insert new ones using level names from summary
      this.category = await CategoryManager.replaceLevels(user, surveyId, category, levelNames, tx)
    }

    this.logDebug(`levels imported: ${levelNames}`)
  }

  async _updateExistingLevels() {
    this.logDebug('published category: updating levels')

    const { category, surveyId, summary, user, tx } = this

    const levelNames = CategoryImportSummary.getLevelNames(summary)

    const levelsExisting = Category.getLevelsArray(category)

    // check that there are no published levels missing in the imported file
    const publishedLevelsExisting = levelsExisting.filter(CategoryLevel.isPublished)
    if (levelNames.length < publishedLevelsExisting.length) {
      const deletedLevelNames = publishedLevelsExisting
        .map(CategoryLevel.getName)
        .filter((oldLevelName) => !levelNames.includes(oldLevelName))
        .flat()
      this._addError(Validation.messageKeys.categoryImport.cannotDeleteLevelsOfPublishedCategory, { deletedLevelNames })
      await this.setStatusFailed()
      return
    }

    for (let index = 0; index < levelNames.length; index++) {
      const levelName = levelNames[index]
      const levelOld = levelsExisting[index]
      if (!levelOld) {
        // insert new level
        const level = Category.newLevel(category, { [CategoryLevel.keysProps.name]: levelName }, index)
        const { category: categoryUpdated } = /* NOSONAR */ await CategoryManager.insertLevel(
          { user, surveyId, level, system: true },
          tx
        )
        this.category = categoryUpdated
      } else if (CategoryLevel.getName(levelOld) !== levelName) {
        // update level name
        const { category: categoryUpdated } = /* NOSONAR */ await CategoryManager.updateLevelProp(
          user,
          surveyId,
          Category.getUuid(category),
          CategoryLevel.getUuid(levelOld),
          Category.keysProps.name,
          levelName,
          tx
        )
        this.category = categoryUpdated
      }
    }

    if (levelNames.length < levelsExisting.length) {
      // delete draft levels missing in imported file (starting from the last level)
      const levelsToDelete = levelsExisting.slice(levelNames.length).reverse()

      for (const levelToDelete of levelsToDelete) {
        this.category = /* NOSONAR */ await CategoryManager.deleteLevel(
          user,
          surveyId,
          Category.getUuid(category),
          CategoryLevel.getUuid(levelToDelete),
          tx
        )
      }
    }
  }

  async _importItemExtraDef() {
    this.logDebug('importing item extra def')

    const itemExtraDef = this.extractItemExtraDef()

    if (!A.isEmpty(itemExtraDef)) {
      await CategoryManager.updateCategoryProp(
        {
          user: this.user,
          surveyId: this.surveyId,
          categoryUuid: Category.getUuid(this.category),
          key: Category.keysProps.itemExtraDef,
          value: itemExtraDef,
          system: true,
        },
        this.tx
      )
      this.category = Category.assocItemExtraDef(itemExtraDef)(this.category)
    }

    this.logDebug('item extra def imported', itemExtraDef)
  }

  async _importItems() {
    this.logDebug('reading flat data file rows')

    const { surveyId, category, user, tx } = this

    // init items updater
    this.itemsUpdater = new CategoryItemsUpdater({
      surveyId,
      category,
      user,
      errorHandler: this._addError.bind(this),
      itemExtraPropsExtrator: this.extractItemExtraProps.bind(this),
      imagesByCodes: this.itemImagesByCodes,
      tx,
    })
    await this.itemsUpdater.init()

    const imagesZip = await this._openImagesZip()
    try {
      await this._readItems()
    } finally {
      imagesZip?.close()
    }
  }

  async _openImagesZip(): Promise<ItemImagesImportZip | null> {
    const imagesFilePath = CategoryImportSummary.getImagesFilePath(this.summary)
    if (!imagesFilePath) return null

    const zip = new ItemImagesImportZip(imagesFilePath)
    await zip.init()
    this.itemImagesImporter = new ItemImagesImporter({
      surveyId: this.surveyId,
      fileType: SurveyFile.SurveyFileType.categoryItemImage,
      maxCount: ItemImageUtils.getMaxCount(this.category),
      zip,
      tx: this.tx,
    })
    await this.itemImagesImporter.init()
    return zip
  }

  async _readItems() {
    const { survey, summary } = this

    const reader = CategoryImportFlatDataParser.createRowsReaderFromStream({
      stream: await this.createReadStream(),
      survey,
      summary,
      onRowItem: async (itemRow) => {
        if (this.isCanceled()) {
          reader.cancel()
          return
        }
        await this._onItemRow(itemRow)
      },
      onTotalChange: (total) => {
        this.total = total + 1 // +1 consider final db inserts
      },
    })

    await reader.start()

    this.logDebug(`${this.total - 1} rows read`)
  }

  async _onItemRow(itemRow) {
    const { error, levelIndex, codes, labelsByLang, descriptionsByLang, extra, imageRefs } = itemRow
    if (error) {
      this._addError(error.key, error.params)
    } else if (this._checkCodesNotEmpty(codes)) {
      const itemCodeKey = String(codes)
      const itemCached = this.itemsUpdater.getItemCachedByCodes(codes)

      if (itemCached && !itemCached.placeholder) {
        this._addErrorCodeDuplicate(levelIndex, itemCodeKey)
      } else if (!itemCached) {
        const levels = Category.getLevelsArray(this.category)
        const level = levels[levelIndex]
        const images = await this._importItemImages(imageRefs)

        const { inserted } = await this.itemsUpdater.insertOrUpdateItem({
          itemCodes: codes,
          level,
          placeholder: false,
          labelsByLang,
          descriptionsByLang,
          extra,
          images,
        })

        if (inserted) {
          this.totalItemsInserted++
        }
      }
    }
    this.incrementProcessedItems()
  }

  // stores the images of a row (ZIP import file) and returns them; null to keep the existing ones
  async _importItemImages(imageRefs): Promise<ItemImage[] | null> {
    if (!this.itemImagesImporter || !imageRefs) return null
    const { images, errors } = await this.itemImagesImporter.importImages(imageRefs)
    for (const { key, params } of errors) {
      this._addError(key, params)
    }
    return images
  }

  _checkCodesNotEmpty(codes) {
    if (codes.length === 0) {
      this._addErrorCodeRequired(0)
      return false
    }

    let errorsFound = false
    for (const [i, code] of codes.entries()) {
      if (StringUtils.isBlank(code)) {
        this._addErrorCodeRequired(i)
        errorsFound = true
      }
    }

    return !errorsFound
  }

  _addErrorCodeDuplicate(levelIndex, codes) {
    const code = codes[levelIndex]
    const columnName = CategoryImportSummary.getColumnName(
      CategoryImportSummary.itemTypes.code,
      levelIndex
    )(this.summary)
    this._addError(Validation.messageKeys.categoryImport.codeDuplicate, {
      columnName,
      code,
    })
  }

  _addErrorCodeRequired(levelIndex) {
    const columnName = CategoryImportSummary.getColumnName(
      CategoryImportSummary.itemTypes.code,
      levelIndex
    )(this.summary)
    this._addError(Validation.messageKeys.categoryImport.codeRequired, {
      columnName,
    })
  }

  _addError(key, params = {}) {
    this.addError({
      error: Validation.newInstance(false, {}, [ValidationResult.newInstance(key, params)]),
    })
  }
}

export default class CategoryImportJob extends Job {
  static readonly type = 'CategoryImportJob'

  constructor(params, type = CategoryImportJob.type, internalJobConstructor = CategoryImportInternalJob) {
    super(type, params, [new internalJobConstructor(params), new CategoryValidationJob(params)])
  }

  async generateResult() {
    const result = await super.generateResult()
    const { category } = this.context
    return {
      ...result,
      category,
    }
  }
}
