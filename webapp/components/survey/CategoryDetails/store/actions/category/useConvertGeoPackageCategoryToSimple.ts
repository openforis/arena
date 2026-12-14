import { useCallback } from 'react'

import * as Category from '@core/survey/category'
import { ExtraPropDef } from '@core/survey/extraPropDef'
import { useAppDispatch } from '@webapp/store'
import { DialogConfirmActions } from '@webapp/store/ui'

import { useUpdateCategoryItemExtraPropItem } from './useUpdateCategoryItemExtraPropItem'

export const useConvertGeoPackageCategoryToSimple = ({ setState }) => {
  const dispatch = useAppDispatch()
  const updateCategoryItemExtraPropItem = useUpdateCategoryItemExtraPropItem({ setState })

  return useCallback(
    (categoryUuid) => {
      dispatch(
        DialogConfirmActions.showDialogConfirm({
          key: 'categories:categoryEdit.convertGeoPackageCategoryToSimple.confirmMessage',
          onOk: async () => {
            // unlock the 'location' extra prop rather than deleting it, to avoid losing the location
            // value stored on every item; the user can delete it manually afterwards if they want to
            await updateCategoryItemExtraPropItem({
              categoryUuid,
              name: Category.locationItemExtraDefName,
              itemExtraDef: {
                name: Category.locationItemExtraDefName,
                dataType: ExtraPropDef.dataTypes.geometryPoint,
                locked: false,
              },
            })
          },
        })
      )
    },
    [dispatch, updateCategoryItemExtraPropItem]
  )
}
