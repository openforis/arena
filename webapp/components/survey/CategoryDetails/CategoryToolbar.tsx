import React from 'react'

import type { ArenaCategory } from '@openforis/arena-core'

import * as Category from '@core/survey/category'
import { Button, ButtonIconInfo, ButtonMenu } from '@webapp/components'
import { AppIcon } from '@webapp/components/AppIcon'
import { Checkbox } from '@webapp/components/form'
import { useI18n } from '@webapp/store/system'
import { MetaItemEditorToolbar } from '../MetaItemEditorHeader'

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
      key: 'categoryEdit.samplingPointDataCategoryType',
      infoKey: hasLocationExtraProp ? 'categoryEdit.samplingPointDataCategoryTypeInfo' : null,
    }
  }
  if (hasLocationExtraProp) {
    return { key: 'categoryEdit.geoPackageCategory', infoKey: 'categoryEdit.geoPackageCategoryInfo' }
  }
  return null
}

type CategoryToolbarProps = {
  Actions: Record<string, any>
  advancedFunctionsMenuItems: { key: string; label: string; onClick: () => void }[]
  category: ArenaCategory
  readOnly: boolean
}

/**
 * Actions editing the category and its type, below the header (as in the taxonomy editor).
 */
export const CategoryToolbar = (props: CategoryToolbarProps): React.ReactElement => {
  const { Actions, advancedFunctionsMenuItems, category, readOnly } = props

  const i18n = useI18n()

  const hasLocationExtraProp = Category.hasLocationExtraProp(category)
  const isSamplingPointData = Category.getName(category) === Category.samplingPointDataCategoryName
  const typeLabel = getTypeLabel({ hasLocationExtraProp, isSamplingPointData })

  return (
    <MetaItemEditorToolbar className="category__toolbar">
      {!readOnly && (
        <>
          <Button
            className="extra-props-btn"
            iconName="list"
            iconSize={16}
            label="extraProp.label_other"
            onClick={Actions.toggleEditExtraPropertiesPanel}
            variant="outlined"
          />
          {advancedFunctionsMenuItems.length > 0 && (
            <ButtonMenu
              className="advanced-functions-btn"
              iconName="settings"
              iconSize={16}
              items={advancedFunctionsMenuItems}
              label="common.advancedFunctions"
              variant="outlined"
            />
          )}
          {isSamplingPointData && hasLocationExtraProp && (
            <Button
              className="generate-whisp-btn"
              iconAlt="Whisp"
              iconHeight={20}
              iconSrc="/img/of_whisp_icon.png"
              iconWidth={20}
              label="categoryEdit.generateSamplingPointDataWhisp.buttonLabel"
              onClick={Actions.generateSamplingPointDataWhisp}
              variant="outlined"
            />
          )}
        </>
      )}
      {Category.isReportingData(category) && (
        <Checkbox
          checked
          className="reporting-data-checkbox"
          disabled={readOnly}
          label="categoryEdit.reportingData"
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
          {i18n.t('categoryEdit.samplingPointDataCategoryLocationMissing')}
        </span>
      )}
    </MetaItemEditorToolbar>
  )
}
