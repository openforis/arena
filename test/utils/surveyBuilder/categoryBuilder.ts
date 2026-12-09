import * as Category from '@core/survey/category'
import * as CategoryLevel from '@core/survey/categoryLevel'
import { type ItemImagesSettings, settingsPropKey as itemImagesSettingsPropKey } from '@core/survey/itemImage'
import * as CategoryManager from '@server/modules/category/manager/categoryManager'

import type { ItemBuilder } from './categoryItemBuilder'

export class CategoryBuilder {
  name: string
  childItemBuilders: ItemBuilder[]
  levelNames: string[]
  _extraProps: Record<string, any>
  _itemImagesSettings: ItemImagesSettings | null
  _built: Record<string, any>

  constructor(name) {
    this.name = name
    this.childItemBuilders = []
    this.levelNames = []
    this._extraProps = {}
    this._itemImagesSettings = null
  }

  levels(...levelNames) {
    this.levelNames = [...levelNames]
    return this
  }

  items(...itemBuilders) {
    this.childItemBuilders = [...itemBuilders]
    return this
  }

  itemImages(settings: ItemImagesSettings) {
    this._itemImagesSettings = settings
    return this
  }

  extraProps(extraPropsDefs) {
    this._extraProps = extraPropsDefs
    return this
  }

  build() {
    // Memoized: build() can be called multiple times (once to wire the in-memory survey,
    // once more from buildAndStore() to persist it) and must return the same category/uuid every time.
    if (this._built) return this._built

    let category = Category.newCategory({
      [Category.keysProps.name]: this.name,
      [Category.keysProps.itemExtraDef]: this._extraProps,
      ...(this._itemImagesSettings ? { [itemImagesSettingsPropKey]: this._itemImagesSettings } : {}),
    })
    if (this.levelNames.length > 0) {
      const levels = this.levelNames.map((levelName, index) =>
        Category.newLevel(category, { [CategoryLevel.keysProps.name]: levelName }, index)
      )
      category = Category.assocLevelsArray(levels)(category)
    }
    const items = this.childItemBuilders.flatMap((itemBuilder) => itemBuilder.build(category))

    this._built = {
      category,
      items,
    }
    return this._built
  }

  async buildAndStore(user, surveyId, t) {
    const { category, items } = this.build()
    await CategoryManager.insertCategory({ user, surveyId, category, system: false, validate: false }, t)
    if (items.length > 0) {
      await CategoryManager.insertItems(user, surveyId, items, t)
    }
  }
}
