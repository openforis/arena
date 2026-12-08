import classNames from 'classnames'

import * as CategoryItem from '@core/survey/categoryItem'
import * as ItemImageUtils from '@core/survey/itemImage'
import * as NodeDefLayout from '@core/survey/nodeDefLayout'
import { ItemImagesPreview } from '@webapp/components/survey/ItemImages'

const thumbnailSize = 40

type CodeItemChoiceListProps = {
  disabled: boolean
  imagesDisplay: string
  itemLabelFunction: (item: Record<string, any>) => string
  items: Record<string, any>[]
  // checkboxes when true, radio buttons otherwise
  multiple: boolean
  onItemAdd: (item: Record<string, any>) => void
  onItemRemove: (item: Record<string, any>) => void
  selectedItems: Record<string, any>[]
}

/**
 * Category items with their images, as a list (thumbnails) or as tiles: radio button / checkbox, image and label
 * are in the same selectable item, so it is clear which item an image belongs to.
 */
export const CodeItemChoiceList = (props: CodeItemChoiceListProps) => {
  const { disabled, imagesDisplay, itemLabelFunction, items, multiple, onItemAdd, onItemRemove, selectedItems } = props

  const tiles = imagesDisplay === NodeDefLayout.itemImagesDisplayTypes.tiles
  // placeholders keep the labels aligned, only if some items have images
  const placeholder = items.some((item) => ItemImageUtils.getImages(item).length > 0)

  return (
    <div className={classNames('code-item-choices', { tiles })} role={multiple ? 'group' : 'radiogroup'}>
      {items.map((item) => {
        const uuid = CategoryItem.getUuid(item)
        const selected = selectedItems.some(CategoryItem.isEqual(item))
        const itemLabel = itemLabelFunction(item)
        return (
          <label key={uuid} className={classNames('code-item-choice', { selected, disabled })}>
            <input
              checked={selected}
              disabled={disabled}
              // a selected radio button can be deselected too (empty value)
              onChange={() => (selected ? onItemRemove(item) : onItemAdd(item))}
              onClick={() => {
                if (selected && !multiple) onItemRemove(item)
              }}
              type={multiple ? 'checkbox' : 'radio'}
            />
            <ItemImagesPreview
              className="code-item-choice__image"
              enlargeButton={tiles}
              item={item}
              itemLabel={itemLabel}
              placeholder={placeholder || tiles}
              size={tiles ? null : thumbnailSize}
            />
            <span className="code-item-choice__label">{itemLabel}</span>
          </label>
        )
      })}
    </div>
  )
}
