import * as Category from '@core/survey/category'
import * as CategoryItem from '@core/survey/categoryItem'
import * as CategoryLevel from '@core/survey/categoryLevel'
import type { ItemImage } from '@core/survey/itemImage'

export class ItemBuilder {
  code: string
  _label: string
  extraProps: Record<string, any>
  childItemBuilders: ItemBuilder[]
  _images: ItemImage[]

  constructor(code) {
    this.code = code
    this._label = ''
    this.extraProps = {}
    this.childItemBuilders = []
    this._images = []
  }

  label(label) {
    this._label = label
    return this
  }

  extra(extraProps) {
    this.extraProps = extraProps
    return this
  }

  images(...images: ItemImage[]) {
    this._images = [...images]
    return this
  }

  items(...itemBuilders) {
    this.childItemBuilders = [...itemBuilders]
    return this
  }

  build(category, parentItem = null, levelIndex = 0) {
    const level = Category.getLevelByIndex(levelIndex)(category)
    const item = CategoryItem.newItem(CategoryLevel.getUuid(level), CategoryItem.getUuid(parentItem), {
      [CategoryItem.keysProps.code]: this.code,
      [CategoryItem.keysProps.labels]: { en: this._label },
      [CategoryItem.keysProps.extra]: this.extraProps,
      ...(this._images.length > 0 ? { [CategoryItem.keysProps.images]: this._images } : {}),
    })
    const descendants = this.childItemBuilders.flatMap((childItemBuilder) =>
      childItemBuilder.build(category, item, levelIndex + 1)
    )
    return [item, ...descendants]
  }
}
