import { useCallback } from 'react'
import axios from 'axios'

import * as A from '@core/arena'
import * as Category from '@core/survey/category'
import * as CategoryItem from '@core/survey/categoryItem'
import * as CategoryLevel from '@core/survey/categoryLevel'
import { useAppDispatch } from '@webapp/store'
import { SurveyActions, useSurveyId } from '@webapp/store/survey'
import { DialogConfirmActions, LoaderActions } from '@webapp/store/ui'
import { State } from '../../state'

const _delete =
  ({ surveyId, category, level, item, setState }) =>
  async (dispatch) => {
    dispatch(LoaderActions.showLoader())

    const levelIndex = CategoryLevel.getIndex(level)
    const itemUuid = CategoryItem.getUuid(item)
    const deletedItemIndex = CategoryItem.getIndex(item)

    const {
      data: { category: categoryUpdated },
    } = await axios.delete(`/api/survey/${surveyId}/categories/${Category.getUuid(category)}/items/${itemUuid}`)
    setState(
      A.pipe(
        State.dissocItem({ levelIndex, itemUuid }),
        State.updateSiblingItemIndexesAfterDelete({ levelIndex, deletedItemIndex }),
        State.assocCategory({ category: categoryUpdated })
      )
    )

    dispatch(SurveyActions.metaUpdated())
    dispatch(LoaderActions.hideLoader())
  }

export const useDeleteItem = ({ setState }) => {
  const dispatch = useAppDispatch()
  const surveyId = useSurveyId()

  return useCallback(
    ({ category, level, item, leaf }) => {
      const messageKeyConfirm = leaf
        ? 'categories:categoryEdit.confirmDeleteItem'
        : 'categories:categoryEdit.confirmDeleteItemWithChildren'

      dispatch(
        DialogConfirmActions.showDialogConfirm({
          key: messageKeyConfirm,
          onOk: () => dispatch(_delete({ surveyId, category, level, item, setState })),
        })
      )
    },
    [dispatch, setState, surveyId]
  )
}
