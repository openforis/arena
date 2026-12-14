import { useCallback } from 'react'

import * as A from '@core/arena'
import * as Category from '@core/survey/category'
import * as Survey from '@core/survey/survey'
import * as API from '@webapp/service/api'
import { useAppDispatch } from '@webapp/store'
import { SurveyActions, useSurvey } from '@webapp/store/survey'
import { useI18n } from '@webapp/store/system'
import { DialogConfirmActions, NotificationActions } from '@webapp/store/ui'

const _delete =
  ({ survey, category, callback }) =>
  async (dispatch) => {
    const surveyId = Survey.getId(survey)
    const categoryUuid = Category.getUuid(category)
    await API.deleteCategory({ surveyId, categoryUuid })

    dispatch(SurveyActions.surveyCategoryDeleted(categoryUuid))

    if (callback) {
      callback()
    }
  }

export const useDelete = () => {
  const i18n = useI18n()
  const dispatch = useAppDispatch()
  const survey = useSurvey()

  return useCallback(
    ({ category, initData }) => {
      const unused = A.isEmpty(Survey.getNodeDefsByCategoryUuid(Category.getUuid(category))(survey))

      if (unused) {
        dispatch(
          DialogConfirmActions.showDialogConfirm({
            key: 'categories:categoryEdit.confirmDelete',
            params: { categoryName: Category.getName(category) || i18n.t('common.undefinedName') },
            onOk: () => dispatch(_delete({ survey, category, callback: initData })),
          })
        )
      } else {
        dispatch(NotificationActions.notifyInfo({ key: 'categories:categoryEdit.cantBeDeleted' }))
      }
    },
    [dispatch, i18n, survey]
  )
}
