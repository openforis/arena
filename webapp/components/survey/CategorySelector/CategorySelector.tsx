import './CategorySelector.scss'

import { useCallback, useEffect, useMemo, useState } from 'react'

import type { ArenaUuid, ArenaValidation } from '@openforis/arena-core'

import * as A from '@core/arena'
import * as StringUtils from '@core/stringUtils'
import * as Category from '@core/survey/category'
import { ButtonIconEdit, ButtonManage } from '@webapp/components/buttons'
import Dropdown from '@webapp/components/form/Dropdown'
import { useNotifyWarning } from '@webapp/components/hooks'
import PanelRight from '@webapp/components/PanelRight'
import ButtonMetaItemAdd, { metaItemTypes } from '@webapp/components/survey/ButtonMetaItemAdd'
import CategoryDetails from '@webapp/components/survey/CategoryDetails'
import CategoryList from '@webapp/components/survey/CategoryList'
import { useNotifyNameDuplicateNotSaved } from '@webapp/components/survey/MetaItemCreateDialog'
import * as API from '@webapp/service/api'
import { useSurveyId } from '@webapp/store/survey'
import { useI18n } from '@webapp/store/system'
import { TestId } from '@webapp/utils/testId'

type CategorySelectorProps = {
  categoryUuid?: ArenaUuid
  validation?: ArenaValidation
  disabled?: boolean
  onChange?: (...args: any[]) => any
  onCategoryLoad?: (...args: any[]) => any
  filterFunction?: (...args: any[]) => any
  emptySelection?: boolean
  showAdd?: boolean
  showEdit?: boolean
  showManage?: boolean
}

export const CategorySelector = (props: CategorySelectorProps) => {
  const {
    categoryUuid = null, // Selected categoryUuid
    disabled = false,
    emptySelection = false,
    filterFunction = null,
    onCategoryLoad = A.identity,
    onChange = A.identity,
    showAdd = true,
    showEdit = true,
    showManage = true,
    validation = null,
  } = props

  const i18n = useI18n()
  const surveyId = useSurveyId()
  const notifyWarning = useNotifyWarning()

  const [category, setCategory] = useState({})
  const [showCategoriesPanel, setShowCategoriesPanel] = useState(false)
  const [categoryToEdit, setCategoryToEdit] = useState(null)
  // name typed in the category editor used by another category (not saved): the panel can't be closed
  const [editedNameDuplicate, setEditedNameDuplicate] = useState<string | null>(null)
  const notifyNameDuplicateNotSaved = useNotifyNameDuplicateNotSaved({ metaItemType: metaItemTypes.category })

  const emptyItem = useMemo(() => ({ uuid: null, label: i18n.t('common.notSpecified') }), [])

  const categoriesLookupFunction = useCallback(
    async (value) => {
      if (showCategoriesPanel || categoryToEdit) return []

      const categories = await API.fetchCategories({ surveyId, search: value })
      const filteredCategories = filterFunction ? categories.filter(filterFunction) : categories
      return emptySelection ? [emptyItem, ...filteredCategories] : filteredCategories
    },
    // force dropdown items to reload when edit panel is closed
    [filterFunction, surveyId, emptySelection, emptyItem, showCategoriesPanel, categoryToEdit]
  )

  const loadCategory = useCallback(async () => {
    if (A.isEmpty(categoryUuid)) return null
    const categorySelected = await API.fetchCategory({ surveyId, categoryUuid })
    onCategoryLoad(categorySelected)
    return categorySelected
  }, [categoryUuid, onCategoryLoad, surveyId])

  useEffect(() => {
    loadCategory().then(setCategory)
  }, [loadCategory])

  const onCategoryUpdate = useCallback(
    ({ category: categoryUpdated }) => {
      setCategoryToEdit(categoryUpdated)
    },
    [setCategoryToEdit]
  )

  const checkEditCategoryNameSpecified = useCallback(() => {
    if (StringUtils.isBlank(Category.getName(categoryToEdit))) {
      notifyWarning({ key: 'validationErrors:categoryEdit.nameNotSpecified', timeout: 2000 })
      return false
    }
    return true
  }, [categoryToEdit, notifyWarning])

  const onCategoryEditPanelClose = useCallback(async () => {
    if (editedNameDuplicate) {
      notifyNameDuplicateNotSaved(editedNameDuplicate)
      return
    }
    const categoryEditedUuid = Category.getUuid(categoryToEdit)
    const { deleted } = await API.cleanupCategory({ surveyId, categoryUuid: categoryEditedUuid })
    if (deleted) {
      if (categoryUuid === categoryEditedUuid) {
        // previously selected category has been deleted, deselect it from dropdown
        onChange(null)
      }
      // close edit panel
      setCategoryToEdit(null)
    } else if (checkEditCategoryNameSpecified()) {
      // update category dropdown with latest changes
      onChange(categoryToEdit)
      // close edit panel
      setCategoryToEdit(null)
    }
  }, [
    categoryUuid,
    categoryToEdit,
    editedNameDuplicate,
    notifyNameDuplicateNotSaved,
    onChange,
    surveyId,
    setCategoryToEdit,
    checkEditCategoryNameSpecified,
  ])

  return (
    <div className="category-selector">
      <Dropdown
        testId={TestId.categorySelector.dropdown}
        disabled={disabled}
        items={categoriesLookupFunction}
        itemValue={Category.keys.uuid}
        itemLabel={(item) => (item.uuid ? Category.getName(item) : emptyItem.label)}
        validation={validation}
        validationTooltipPosition="top"
        selection={category}
        onChange={onChange}
      />

      {showEdit && category && (
        <ButtonIconEdit onClick={() => setCategoryToEdit(category)} size="small" showLabel variant="outlined" />
      )}

      {showAdd && !disabled && (
        <ButtonMetaItemAdd
          id={TestId.categorySelector.addCategoryBtn}
          onAdd={setCategoryToEdit}
          metaItemType={metaItemTypes.category}
          variant="outlined"
        />
      )}
      {showManage && <ButtonManage size="small" onClick={() => setShowCategoriesPanel(true)} />}
      {showCategoriesPanel && !categoryToEdit && (
        <PanelRight
          width="100vw"
          onClose={() => setShowCategoriesPanel(false)}
          header={i18n.t('appModules.categories')}
        >
          <CategoryList
            canSelect={!disabled}
            selectedItemUuid={categoryUuid}
            onSelect={onChange}
            onCategoryCreated={setCategoryToEdit}
            onCategoryOpen={setCategoryToEdit}
          />
        </PanelRight>
      )}
      {categoryToEdit && (
        <PanelRight
          width="100vw"
          onClose={onCategoryEditPanelClose}
          header={i18n.t('category:categoryEdit.header')}
          showFooter
        >
          <CategoryDetails
            categoryUuid={Category.getUuid(categoryToEdit)}
            onCategoryUpdate={onCategoryUpdate}
            onNameDuplicateChange={setEditedNameDuplicate}
            showClose={false}
          />
        </PanelRight>
      )}
    </div>
  )
}
