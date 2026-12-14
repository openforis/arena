import './itemDetails.scss'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import classNames from 'classnames'

import type { ArenaCategoryItem, ArenaCategoryLevel } from '@openforis/arena-core'

import * as Category from '@core/survey/category'
import * as CategoryItem from '@core/survey/categoryItem'
import * as CategoryLevel from '@core/survey/categoryLevel'
import * as ItemImageUtils from '@core/survey/itemImage'
import * as SurveyFile from '@core/survey/surveyFile'
import * as Validation from '@core/validation/validation'
import { Button, ButtonDelete } from '@webapp/components'
import { AppIcon } from '@webapp/components/AppIcon'
import ErrorBadge from '@webapp/components/ErrorBadge'
import { FormItem, Input } from '@webapp/components/form/Input'
import { ItemImagesEditor, ItemImageThumbnail } from '@webapp/components/survey/ItemImages'
import LabelsEditor from '@webapp/components/survey/LabelsEditor'
import { useSurveyPreferredLang } from '@webapp/store/survey'
import { useAuthCanEditSurvey } from '@webapp/store/user'
import { TestId } from '@webapp/utils/testId'
import { State, useActions } from '../../store'

import { ItemExtraPropsEditor } from './ItemExtraPropsEditor'

type ItemDetailsProps = {
  level: ArenaCategoryLevel
  index: number
  item: ArenaCategoryItem
  state: Record<string, any>
  setState: (...args: any[]) => any
}

const ItemDetails = (props: ItemDetailsProps) => {
  const { level, index, item: itemProp, state, setState } = props

  const elemRef = useRef(null)
  const isInitialMount = useRef(true)

  const readOnly = !useAuthCanEditSurvey()
  const lang = useSurveyPreferredLang()

  const [item, setItem] = useState(itemProp)

  const category = State.getCategory(state)
  const categoryUuid = useMemo(() => Category.getUuid(category), [category])
  const itemExtraDefsArray = Category.getItemExtraDefsArray(category)
  const validation = Category.getItemValidation(item)(category)
  const valid = Validation.isValid(validation)
  const { published: disabled } = item
  const code = CategoryItem.getCode(item)
  const label = CategoryItem.getLabel(lang, false)(item)
  const itemImages = CategoryItem.getImages(item)

  const levelIndex = useMemo(() => CategoryLevel.getIndex(level), [level])
  const levelIsLast = levelIndex === Category.getLevelsArray(category).length - 1
  const itemActive = State.getItemActive({ levelIndex })(state)
  const itemActiveUuid = itemActive ? CategoryItem.getUuid(itemActive) : null
  const itemUuid = useMemo(() => CategoryItem.getUuid(item), [item])
  const active = itemUuid === itemActiveUuid
  const leaf = active && State.isItemActiveLeaf({ levelIndex })(state)
  const extraPropsEditorVisible =
    itemExtraDefsArray.length > 0 &&
    (levelIsLast || !Category.isReportingData(category) || itemExtraDefsArray.length > 1)

  const Actions = useActions({ setState })
  const { setItemActive, resetItemActive } = Actions

  const updateProp = useCallback(
    ({ key, value }) => {
      setItem(CategoryItem.assocProp({ key, value }))
      Actions.updateItemProp({ categoryUuid, levelIndex, itemUuid, key, value })
    },
    [Actions, categoryUuid, itemUuid, levelIndex]
  )

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false
      if (active) {
        elemRef.current.scrollIntoView(false)
      }
    }
  }, [active])

  // Update item when itemProp changes (e.g. after saving the item or when another item is selected)
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- keeps the local item in sync with the item prop
    setItem(itemProp)
  }, [itemProp])

  const moveItem = useCallback(
    ({ offset }) => {
      Actions.moveItem({ setItem, category, level, item, offset })
    },
    [Actions, category, item, level]
  )

  const onMoveUpClick = useCallback(() => moveItem({ offset: -1 }), [moveItem])

  const onMoveDownClick = useCallback(() => moveItem({ offset: 1 }), [moveItem])

  const onDeleteClick = useCallback(
    () => Actions.deleteItem({ category, level, item, leaf }),
    [Actions, category, item, leaf, level]
  )

  const prefixId = `category-level-${levelIndex}-item-${index}`

  const toggleActive = useCallback(() => {
    if (active) {
      resetItemActive({ levelIndex })
    } else {
      setItemActive({ levelIndex, itemUuid })
    }
  }, [active, itemUuid, levelIndex, resetItemActive, setItemActive])

  // collapse the item when clicking outside of it, unless nested levels are showing its descendants
  useEffect(() => {
    if (!active) return undefined

    const onDocumentClick = (event) => {
      const { target } = event
      const elem = elemRef.current
      const categoryElem = elem?.closest('.category')
      // ignore clicks outside of the category editor (e.g. dialogs) or inside the item itself
      if (!categoryElem?.contains(target) || elem.contains(target)) return
      if (!leaf) return
      const targetLevelElem = target.closest('.category__level')
      if (targetLevelElem && Number(targetLevelElem.dataset.levelIndex) > levelIndex) return
      resetItemActive({ levelIndex, itemUuid })
    }
    document.addEventListener('click', onDocumentClick)
    return () => document.removeEventListener('click', onDocumentClick)
  }, [active, itemUuid, leaf, levelIndex, resetItemActive])

  return (
    <div
      id={prefixId}
      data-testid={TestId.categoryDetails.item(levelIndex, index)}
      className={classNames('category__item', { active, 'not-valid': !valid })}
      key={CategoryItem.getUuid(item)}
      ref={elemRef}
    >
      <button
        type="button"
        id={`${prefixId}-btn-toggle`}
        className="category__item-header"
        data-testid={active ? TestId.categoryDetails.itemCloseBtn(levelIndex, index) : undefined}
        onClick={toggleActive}
        aria-expanded={active}
      >
        {!valid && (
          <ErrorBadge
            className="error-badge-inverse"
            id={TestId.categoryDetails.itemErrorBadge(levelIndex, index)}
            validation={validation}
            showLabel={false}
          >
            <AppIcon
              name="error"
              size={17}
              className={classNames('category__item-error-icon', {
                warning: !Validation.isError(validation) && Validation.isWarning(validation),
              })}
            />
          </ErrorBadge>
        )}
        <div className="category__item-index">#{index + 1}</div>
        <div className={classNames('ellipsis', 'category__item-code', { empty: !code })}>{code || '---'}</div>
        <div className={classNames('ellipsis', 'category__item-label', { empty: !label })}>
          {itemImages.length > 0 && (
            <ItemImageThumbnail className="category__item-thumbnail" image={itemImages[0]} size={20} />
          )}
          {label || '---'}
        </div>
        <span className="category__item-toggle-btn">
          <AppIcon className="category__item-toggle-icon" name="expandMore" size={14} />
        </span>
      </button>

      {active && (
        <div className="category__item-body">
          <FormItem label="common.code">
            <Input
              autoFocus
              id={TestId.categoryDetails.itemCode(levelIndex, index)}
              value={CategoryItem.getCode(item)}
              disabled={disabled}
              validation={Validation.getFieldValidation(CategoryItem.keysProps.code)(validation)}
              onChange={(value) =>
                updateProp({ key: CategoryItem.keysProps.code, value: CategoryItem.normalizeCode(value) })
              }
              readOnly={readOnly}
            />
          </FormItem>

          <LabelsEditor
            inputFieldIdPrefix={TestId.categoryDetails.itemLabelPrefix(levelIndex, index)}
            labels={CategoryItem.getLabels(item)}
            onChange={(labels) => updateProp({ key: CategoryItem.keysProps.labels, value: labels })}
            readOnly={readOnly}
          />

          <LabelsEditor
            formLabelKey="common.description"
            inputFieldIdPrefix={TestId.categoryDetails.itemDescriptionPrefix(levelIndex, index)}
            inputType="textarea"
            labels={CategoryItem.getDescriptions(item)}
            onChange={(descriptions) => updateProp({ key: CategoryItem.keysProps.descriptions, value: descriptions })}
            readOnly={readOnly}
          />

          {(!readOnly || itemImages.length > 0) && (
            <ItemImagesEditor
              fileType={SurveyFile.SurveyFileType.categoryItemImage}
              images={itemImages}
              itemLabel={CategoryItem.getLabelWithCode(lang)(item)}
              maxCount={ItemImageUtils.getMaxCount(category)}
              onChange={(images) => updateProp({ key: CategoryItem.keysProps.images, value: images })}
              pictureTypes={ItemImageUtils.pictureTypesForCategoryItems}
              quality={ItemImageUtils.getQuality(category)}
              readOnly={readOnly}
            />
          )}

          {extraPropsEditorVisible && (
            <ItemExtraPropsEditor
              item={item}
              itemExtraDefsArray={itemExtraDefsArray}
              readOnly={readOnly}
              updateProp={updateProp}
              validation={validation}
            />
          )}

          {!readOnly && (
            <div className="button-bar">
              <Button
                disabled={CategoryItem.getIndex(item) === 0}
                className="move-up-btn"
                iconName="arrowUp"
                iconSize={14}
                label="common.moveUp"
                onClick={onMoveUpClick}
                variant="outlined"
              />
              <Button
                className="move-down-btn"
                iconName="arrowDown"
                iconSize={14}
                label="common.moveDown"
                onClick={onMoveDownClick}
                variant="outlined"
              />
              <ButtonDelete
                testId={TestId.categoryDetails.itemDeleteBtn(levelIndex, index)}
                disabled={disabled}
                onClick={onDeleteClick}
                label="categories:categoryEdit.deleteItem"
              />
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default ItemDetails
