import { useCallback } from 'react'

import { Objects } from '@openforis/arena-core'

import * as A from '@core/arena'
import * as Category from '@core/survey/category'
import * as API from '@webapp/service/api'
import { useAppDispatch } from '@webapp/store'
import { SurveyActions, useSurveyId } from '@webapp/store/survey'
import { cancelDebouncedAction, debounceAction } from '@webapp/utils/reduxUtils'
import { State } from '../../state'

const _putCategoryProp =
  ({ surveyId, categoryUuid, key, value, setState }) =>
  async (dispatch) => {
    const category = await API.updateCategoryProp({ surveyId, categoryUuid, key, value })

    setState((statePrev) => {
      const categoryPrev = State.getCategory(statePrev)
      // update UI state only when category comes from the last update performed server side
      const stateUpdated =
        !State.isDirty(statePrev) || isCategoryPropsEqual(category, categoryPrev)
          ? A.pipe(State.assocCategory({ category }), State.dissocDirty)(statePrev)
          : statePrev
      const onCategoryUpdate = State.getOnCategoryUpdate(stateUpdated)
      onCategoryUpdate?.({ category })
      return stateUpdated
    })

    dispatch(SurveyActions.surveyCategoryUpdated(category))
    dispatch(SurveyActions.metaUpdated())
  }

export const useUpdateCategoryProp = ({ setState }) => {
  const dispatch = useAppDispatch()
  const surveyId = useSurveyId()

  // persist false: the value is only kept in the editor (e.g. a duplicate name), the stored one is not changed
  return useCallback(({ key, value, persist = true }: { key: string; value: unknown; persist?: boolean }) => {
    setState((statePrev) => {
      const category = State.getCategory(statePrev)
      const categoryUuid = Category.getUuid(category)
      const debounceKey = `category_prop_update_${categoryUuid}_${key}`

      cancelDebouncedAction(debounceKey)
      if (persist) {
        dispatch(debounceAction(_putCategoryProp({ surveyId, categoryUuid, key, value, setState }), debounceKey))
      }

      return A.pipe(State.assocDirty, State.assocCategoryProp({ key, value }))(statePrev)
    })
  }, [])
}

const isCategoryPropsEqual = (category1, category2) => {
  const prepareItemToCompare = A.omit(Category.keys.validation)
  return Objects.isEqual(prepareItemToCompare(category1), prepareItemToCompare(category2))
}
