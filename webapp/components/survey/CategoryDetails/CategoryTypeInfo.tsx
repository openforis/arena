import React from 'react'

import type { ArenaCategory } from '@openforis/arena-core'

import * as Category from '@core/survey/category'
import { ButtonIconInfo } from '@webapp/components'
import { AppIcon } from '@webapp/components/AppIcon'
import { Checkbox } from '@webapp/components/form'
import { useI18n } from '@webapp/store/system'

// label (and info) of the type of the category, if not a simple one
const getTypeLabel = ({
  hasLocationExtraProp,
  isSamplingPointData,
}: {
  hasLocationExtraProp: boolean
  isSamplingPointData: boolean
}): { key: string; infoKey: string | null } | null => {
  if (isSamplingPointData) {
    return {
      key: 'categories:categoryEdit.samplingPointDataCategoryType',
      infoKey: hasLocationExtraProp ? 'categories:categoryEdit.samplingPointDataCategoryTypeInfo' : null,
    }
  }
  if (hasLocationExtraProp) {
    return {
      key: 'categories:categoryEdit.geoPackageCategory',
      infoKey: 'categories:categoryEdit.geoPackageCategoryInfo',
    }
  }
  return null
}

/**
 * Returns true if the category type info has something to show (the category is not a simple one).
 */
export const hasCategoryTypeInfo = (category: ArenaCategory): boolean =>
  Category.isReportingData(category) ||
  Category.hasLocationExtraProp(category) ||
  Category.getName(category) === Category.samplingPointDataCategoryName

type CategoryTypeInfoProps = {
  Actions: Record<string, any>
  category: ArenaCategory
  readOnly: boolean
}

/**
 * Type of the category (Reporting Data, Sampling Point Data, with geo capabilities), in the header below the actions.
 */
export const CategoryTypeInfo = (props: CategoryTypeInfoProps): React.ReactElement => {
  const { Actions, category, readOnly } = props

  const i18n = useI18n()

  const hasLocationExtraProp = Category.hasLocationExtraProp(category)
  const isSamplingPointData = Category.getName(category) === Category.samplingPointDataCategoryName
  const typeLabel = getTypeLabel({ hasLocationExtraProp, isSamplingPointData })

  return (
    <>
      {Category.isReportingData(category) && (
        <Checkbox
          checked
          className="reporting-data-checkbox"
          disabled={readOnly}
          label="categories:categoryEdit.reportingData"
          onChange={Actions.convertToSimpleCategory}
        />
      )}
      {typeLabel && (
        <span className="category-type-label">
          {i18n.t(typeLabel.key)}
          {typeLabel.infoKey && <ButtonIconInfo title={typeLabel.infoKey} />}
        </span>
      )}
      {isSamplingPointData && !hasLocationExtraProp && (
        <span className="category-type-warning">
          <AppIcon name="warning" size={14} />
          {i18n.t('categories:categoryEdit.samplingPointDataCategoryLocationMissing')}
        </span>
      )}
    </>
  )
}
