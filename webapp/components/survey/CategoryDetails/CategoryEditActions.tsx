import React from 'react'

import type { ArenaCategory } from '@openforis/arena-core'

import * as Category from '@core/survey/category'
import { Button, ButtonMenu } from '@webapp/components'

type CategoryEditActionsProps = {
  Actions: Record<string, any>
  advancedFunctionsMenuItems: { key: string; label: string; onClick: () => void }[]
  category: ArenaCategory
}

/**
 * Actions editing the category, in the header below the file actions (as in the taxonomy editor).
 */
export const CategoryEditActions = (props: CategoryEditActionsProps): React.ReactElement => {
  const { Actions, advancedFunctionsMenuItems, category } = props

  const hasLocationExtraProp = Category.hasLocationExtraProp(category)
  const isSamplingPointData = Category.getName(category) === Category.samplingPointDataCategoryName

  return (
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
          label="categories:categoryEdit.generateSamplingPointDataWhisp.buttonLabel"
          onClick={Actions.generateSamplingPointDataWhisp}
          variant="outlined"
        />
      )}
    </>
  )
}
