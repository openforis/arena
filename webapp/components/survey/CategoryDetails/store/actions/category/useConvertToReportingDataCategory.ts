import { useCallback } from 'react'

import * as API from '@webapp/service/api'
import { useAppDispatch } from '@webapp/store'
import { useSurveyId } from '@webapp/store/survey'
import { DialogConfirmActions } from '@webapp/store/ui'

import { useInit } from './useInit'

export const useConvertToReportingDataCategory = ({ setState }) => {
  const dispatch = useAppDispatch()
  const surveyId = useSurveyId()
  const init = useInit({ setState })

  return useCallback(({ categoryUuid, onCategoryUpdate }) => {
    dispatch(
      DialogConfirmActions.showDialogConfirm({
        key: 'categories:categoryEdit.convertToReportingDataCategory.confirmMessage',
        onOk: async () => {
          await API.convertToReportingDataCategory({ surveyId, categoryUuid })
          // reset state
          init({ categoryUuid, onCategoryUpdate })
        },
      })
    )
  }, [])
}
