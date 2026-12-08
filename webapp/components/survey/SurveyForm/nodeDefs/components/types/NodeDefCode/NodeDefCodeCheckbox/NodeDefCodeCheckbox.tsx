import classNames from 'classnames'

import { ArrayUtils } from '@core/arrayUtils'
import * as CategoryItem from '@core/survey/categoryItem'
import * as ItemImageUtils from '@core/survey/itemImage'
import * as NodeDefLayout from '@core/survey/nodeDefLayout'
import { useI18n } from '@webapp/store/system'

import { CodeItemChoiceList } from './CodeItemChoiceList'

type NodeDefCodeCheckboxProps = {
  canEditRecord?: boolean
  edit?: boolean
  itemLabelFunction: (...args: any[]) => any
  imagesDisplay?: string
  items?: Record<string, any>[]
  multiple?: boolean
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
    multiple = false,
    onItemAdd,
    onItemRemove,
    readOnly = false,
    selectedItems = [],
  } = props

  const i18n = useI18n()

  const disabled = edit || !canEditRecord || readOnly

  const withImages =
    !edit &&
    imagesDisplay !== NodeDefLayout.itemImagesDisplayTypes.none &&
    items.some((item) => ItemImageUtils.getImages(item).length > 0)

  if (withImages) {
    return (
      <div className="survey-form__node-def-code">
        <CodeItemChoiceList
          disabled={disabled}
          imagesDisplay={imagesDisplay}
          itemLabelFunction={itemLabelFunction}
          items={items}
          multiple={multiple}
          onItemAdd={onItemAdd}
          onItemRemove={onItemRemove}
          selectedItems={selectedItems}
        />
      </div>
    )
  }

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
            return (
              <button
                key={CategoryItem.getUuid(item)}
                type="button"
                className={classNames('btn btn-s code-checkbox-btn deselectable', { active: selected })}
                aria-disabled={disabled}
                disabled={disabled}
                onClick={() => {
                  if (selected) onItemRemove(item)
                  else onItemAdd(item)
                }}
              >
                {itemLabelFunction(item)}
              </button>
            )
          })}
    </div>
  )
}

export default NodeDefCodeCheckbox
