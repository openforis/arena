import classNames from 'classnames'

import { ArrayUtils } from '@core/arrayUtils'
import * as CategoryItem from '@core/survey/categoryItem'
import * as NodeDefLayout from '@core/survey/nodeDefLayout'
import { ItemImagesPreview } from '@webapp/components/survey/ItemImages'
import { useI18n } from '@webapp/store/system'

type NodeDefCodeCheckboxProps = {
  canEditRecord?: boolean
  edit?: boolean
  itemLabelFunction: (...args: any[]) => any
  imagesDisplay?: string
  items?: Record<string, any>[]
  onItemAdd: (...args: any[]) => any
  onItemRemove: (...args: any[]) => any
  readOnly?: boolean
  selectedItems?: Record<string, any>[]
}

const NodeDefCodeCheckbox = (props: NodeDefCodeCheckboxProps) => {
  const {
    canEditRecord = false,
    edit = false,
    imagesDisplay = NodeDefLayout.itemImagesDisplayTypes.none,
    itemLabelFunction,
    items = [],
    onItemAdd,
    onItemRemove,
    readOnly = false,
    selectedItems = [],
  } = props

  const i18n = useI18n()

  const disabled = edit || !canEditRecord || readOnly

  return (
    <div className="survey-form__node-def-code">
      {edit
        ? ArrayUtils.fromNumberOfElements(2).map((index) => (
            <button
              key={`node-def-checbox_example_${index}`}
              type="button"
              className="btn btn-s deselectable"
              aria-disabled
              disabled
            >
              {i18n.t(`surveyForm:nodeDefCode.option`, { value: index + 1 })}
            </button>
          ))
        : items.map((item) => {
            const selected = selectedItems.some(CategoryItem.isEqual(item))
            const itemLabel = itemLabelFunction(item)
            const tiles = imagesDisplay === NodeDefLayout.itemImagesDisplayTypes.tiles
            const imagesVisible = imagesDisplay !== NodeDefLayout.itemImagesDisplayTypes.none
            return (
              <button
                key={CategoryItem.getUuid(item)}
                type="button"
                className={classNames('btn btn-s code-checkbox-btn deselectable', { active: selected, tile: tiles })}
                aria-disabled={disabled}
                disabled={disabled}
                onClick={() => {
                  if (selected) onItemRemove(item)
                  else onItemAdd(item)
                }}
              >
                {imagesVisible && (
                  <ItemImagesPreview
                    className="code-checkbox-btn__image"
                    item={item}
                    itemLabel={itemLabel}
                    size={tiles ? 96 : 24}
                  />
                )}
                <span className="code-checkbox-btn__label">{itemLabel}</span>
              </button>
            )
          })}
    </div>
  )
}

export default NodeDefCodeCheckbox
