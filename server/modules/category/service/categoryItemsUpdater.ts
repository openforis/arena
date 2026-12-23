import type { ArenaCategory, ArenaCategoryItem, ArenaUser, ArenaUuid } from '@openforis/arena-core'
import { Objects } from '@openforis/arena-core'

import * as A from '@core/arena'
import { ArrayUtils } from '@core/arrayUtils'
import * as ObjectUtils from '@core/objectUtils'
import * as Category from '@core/survey/category'
import * as CategoryItem from '@core/survey/categoryItem'
import * as CategoryLevel from '@core/survey/categoryLevel'
import type { ItemImage } from '@core/survey/itemImage'
import * as Validation from '@core/validation/validation'
import BatchPersister from '@server/db/batchPersister'
import type { DbClient } from '@server/db/db'
import * as CategoryManager from '../manager/categoryManager'

const codesKey = (codes: string[]) => JSON.stringify(codes)

/**
 * Fetches the images of the existing items of a category indexed by their codes hierarchy, so they can be kept when
 * the items are imported again (the images are not part of the import file).
 */
export const fetchItemImagesByCodes = async ({
  surveyId,
  categoryUuid,
  tx,
}: {
  surveyId: number
  categoryUuid: ArenaUuid
  tx: DbClient
}): Promise<Record<string, ItemImage[]>> => {
  const items = await CategoryManager.fetchItemsByCategoryUuid({ surveyId, categoryUuid, draft: true }, tx)
  const itemsByUuid: Record<ArenaUuid, ArenaCategoryItem> = Object.fromEntries(
    items.map((item) => [CategoryItem.getUuid(item), item])
  )
  const getCodes = (item: ArenaCategoryItem): string[] => {
    const parent = itemsByUuid[CategoryItem.getParentUuid(item)]
    return parent ? [...getCodes(parent), CategoryItem.getCode(item)] : [CategoryItem.getCode(item)]
  }
  const imagesByCodes: Record<string, ItemImage[]> = {}
  for (const item of items) {
    const images = CategoryItem.getImages(item)
    if (images.length > 0) {
      imagesByCodes[codesKey(getCodes(item))] = images
    }
  }
  return imagesByCodes
}

// placeholder: item created only as parent of other items (its own row has not been processed yet)
type CategoryItemCached = ArenaCategoryItem & { placeholder?: boolean }

export default class CategoryItemsUpdater {
  category: ArenaCategory
  errorHandler: (key: string, params?: { [key: string]: unknown }) => void
  existingItems: ArenaCategoryItem[]
  existingItemsProcessedByUuid: Record<ArenaUuid, boolean>
  // images of the items before the import (by codes hierarchy): kept on the imported items with the same codes
  imagesByCodes: Record<string, ItemImage[]>
  itemExtraPropsExtrator: (extra: { [key: string]: unknown }) => { [key: string]: unknown }
  itemsBatchInserter: BatchPersister<ArenaCategoryItem>
  itemsBatchUpdater: BatchPersister<ArenaCategoryItem>
  // existing items of a published category (null parent uuid: first level items)
  existingItemsByParentUuidAndCode: Map<ArenaUuid | null, Map<string, ArenaCategoryItem>>
  // processed items (without props) by ancestor codes + code (as a string)
  itemsCacheByCodes: { [codes: string]: CategoryItemCached }
  // latest index assigned to the children of every parent item
  latestIndexByParent: { [parentItemUuid: ArenaUuid]: number }
  surveyId: number
  tx: DbClient
  user: ArenaUser

  constructor({ surveyId, category, user, tx, errorHandler, itemExtraPropsExtrator, imagesByCodes = {} }) {
    this.surveyId = surveyId
    this.imagesByCodes = imagesByCodes
    this.category = category
    this.user = user
    /**
     * DB transaction.
     */
    this.tx = tx
    this.errorHandler = errorHandler
    this.itemExtraPropsExtrator = itemExtraPropsExtrator

    /**
     * Processed category items indexed by ancestor codes + code (as a string).
     */
    this.itemsCacheByCodes = {}
    /**
     * Track the latest index assigned for each parentItemUuid
     * { [parentItemUuid: string|null]: number }
     */
    this.latestIndexByParent = {}

    this.itemsBatchInserter = new BatchPersister((items) =>
      CategoryManager.insertItems(this.user, this.surveyId, items, this.tx)
    )
    this.itemsBatchUpdater = new BatchPersister((items) =>
      CategoryManager.updateItemsProps(this.user, this.surveyId, Category.getUuid(this.category), items, this.tx)
    )

    // only when updating a published category
    this.existingItems = []
    this.existingItemsByParentUuidAndCode = new Map()
    this.existingItemsProcessedByUuid = {}
  }

  async init() {
    if (Category.isPublished(this.category)) {
      // fetch existing items (only for puslished category update)
      this.existingItems = await CategoryManager.fetchItemsByCategoryUuid(
        { surveyId: this.surveyId, categoryUuid: Category.getUuid(this.category), draft: true },
        this.tx
      )
      for (const item of this.existingItems) {
        const parentUuid = CategoryItem.getParentUuid(item)
        let itemsByCode = this.existingItemsByParentUuidAndCode.get(parentUuid)
        if (!itemsByCode) {
          itemsByCode = new Map()
          this.existingItemsByParentUuidAndCode.set(parentUuid, itemsByCode)
        }
        const code = CategoryItem.getCode(item)
        if (!itemsByCode.has(code)) itemsByCode.set(code, item)
      }
    }
  }

  // images: the ones read from the import file (if any), otherwise the existing ones are kept
  async insertOrUpdateItem({
    itemCodes,
    level,
    placeholder,
    labelsByLang,
    descriptionsByLang,
    extra,
    images: imagesFromFile = null,
  }: {
    itemCodes: string[]
    level: unknown
    placeholder: boolean
    labelsByLang?: Record<string, string>
    descriptionsByLang?: Record<string, string>
    extra?: Record<string, unknown>
    images?: ItemImage[] | null
  }) {
    const itemCached = this.getItemCachedByCodes(itemCodes)
    let item = null
    // --- Compute index among siblings using latestIndexByParent ---
    const parentItemUuid = this._getParentItemUuid(itemCodes)
    if (!(parentItemUuid in this.latestIndexByParent)) {
      this.latestIndexByParent[parentItemUuid] = 0
    }
    const index = this.latestIndexByParent[parentItemUuid]++

    const itemProps: Record<string, unknown> = {
      [CategoryItem.keysProps.code]: ArrayUtils.last(itemCodes),
      [CategoryItem.keysProps.index]: index,
    }
    ObjectUtils.setInPath([CategoryItem.keysProps.labels], labelsByLang, false)(itemProps)
    ObjectUtils.setInPath([CategoryItem.keysProps.descriptions], descriptionsByLang, false)(itemProps)
    if (!placeholder) {
      ObjectUtils.setInPath([CategoryItem.keysProps.extra], this.itemExtraPropsExtrator(extra), false)(itemProps)
    }
    const images = imagesFromFile ?? this.imagesByCodes[codesKey(itemCodes)]
    if (images?.length) {
      itemProps[CategoryItem.keysProps.images] = images
    }

    if (itemCached) {
      // Update existing item if extra props are changed
      item = {
        ...itemCached,
        // Override already inserted item props
        [CategoryItem.keys.props]: itemProps,
      }
      if (!Objects.isEqual(itemCached, item)) {
        // Update already inserted item (only extra props)
        await this.itemsBatchUpdater.addItem(item)
      }
    } else {
      item = await this._insertOrUpdateNewProcessedItem({ level, itemCodes, itemProps })
    }

    item.placeholder = placeholder
    this._putItemIntoCache(itemCodes, item)

    return {
      item,
      inserted: !itemCached,
    }
  }

  async _insertOrUpdateNewProcessedItem({ level, itemCodes, itemProps }) {
    const { category } = this

    const parentItemUuid = this._getParentItemUuid(itemCodes)

    let item = null

    if (Category.isPublished(category)) {
      const code = ArrayUtils.last(itemCodes)
      item = await this._insertOrUpdateItemOfPublishedCategory({ level, parentItemUuid, code, itemProps })
    } else {
      // when category is not published, always insert new items (old items deleted previously)
      item = await this._insertNewItem({ level, parentItemUuid, itemProps })
    }
    return item
  }

  async _insertOrUpdateItemOfPublishedCategory({ level, parentItemUuid, code, itemProps }) {
    let item = null
    const existingItem = this.existingItemsByParentUuidAndCode.get(parentItemUuid)?.get(code)
    if (existingItem) {
      const itemUuid = CategoryItem.getUuid(existingItem)
      if (Objects.isEqual(itemProps, CategoryItem.getProps(existingItem))) {
        item = existingItem
      } else {
        item = { uuid: itemUuid, props: itemProps }
        await this.itemsBatchUpdater.addItem(item)
      }
      this.existingItemsProcessedByUuid[itemUuid] = true
    } else {
      item = await this._insertNewItem({ level, parentItemUuid, itemProps })
    }
    return item
  }

  async flush() {
    if (!(await this._deleteNotProcessedDraftItems())) {
      return false
    }
    await this.itemsBatchInserter.flush()
    await this.itemsBatchUpdater.flush()
    return true
  }

  async _deleteNotProcessedDraftItems() {
    const { category } = this

    if (!Category.isPublished(category)) {
      // items already deleted before inserting new ones
      return true
    }

    const existingItemsNotProcessed = this.existingItems.filter(
      (existingItem) => !this.existingItemsProcessedByUuid[CategoryItem.getUuid(existingItem)]
    )

    // check that there are no published items that have not been processed
    const publishedItemsNotProcessed = existingItemsNotProcessed.filter(CategoryItem.isPublished)
    if (publishedItemsNotProcessed.length > 0) {
      const deletedItemCodes = publishedItemsNotProcessed.flatMap(CategoryItem.getCode)
      this.errorHandler(Validation.messageKeys.categoryImport.cannotDeleteItemsOfPublishedCategory, {
        deletedItemCodes,
      })
      return false
    }

    // not published items can be deleted safely
    const draftItemsNotProcessed = existingItemsNotProcessed.filter((item) => !CategoryItem.isPublished(item))
    if (draftItemsNotProcessed.length > 0) {
      await CategoryManager.deleteItems(
        {
          user: this.user,
          surveyId: this.surveyId,
          categoryUuid: Category.getUuid(this.category),
          items: draftItemsNotProcessed,
        },
        this.tx
      )
    }

    return true
  }

  async _insertNewItem({ level, parentItemUuid, itemProps }) {
    const item = CategoryItem.newItem(CategoryLevel.getUuid(level), parentItemUuid, itemProps)
    await this.itemsBatchInserter.addItem(item)
    return item
  }

  getItemCachedByCodes(itemCodes) {
    return this.itemsCacheByCodes[String(itemCodes)]
  }

  _putItemIntoCache(itemCodes, item) {
    const itemWithoutProps = A.omit([ObjectUtils.keys.props])(item)
    this.itemsCacheByCodes[String(itemCodes)] = itemWithoutProps // store item without props in cache to save memory
  }

  _getParentItemUuid(itemCodes) {
    if (itemCodes.length > 1) {
      const parentItemCodes = itemCodes.slice(0, -1)
      const itemParent = this.getItemCachedByCodes(parentItemCodes)
      if (itemParent) {
        return CategoryItem.getUuid(itemParent)
      } else {
        this.errorHandler(Validation.messageKeys.categoryImport.invalidParentItemOrder, {
          parentItemCodes: String(parentItemCodes),
        })
      }
    }

    return null
  }
}
