import { useCallback } from 'react'

import * as API from '@webapp/service/api'
import { useAppDispatch } from '@webapp/store'
import { SurveyActions, useSurveyId } from '@webapp/store/survey'

import { useRefreshTaxonomy } from './useRefreshTaxonomy'

export const useUpdateTaxonomyExtraPropDef = ({ setState }) => {
  const dispatch = useAppDispatch()
  const surveyId = useSurveyId()
  const refreshTaxonomy = useRefreshTaxonomy({ setState })

  return useCallback(
    async ({ taxonomyUuid, propName, extraPropDef = null, deleted = false }) => {
      try {
        const taxonomy = await API.updateTaxonomyExtraPropDef({
          surveyId,
          taxonomyUuid,
          propName,
          extraPropDef,
          deleted,
        })
        dispatch(SurveyActions.surveyTaxonomyUpdated(taxonomy))
        dispatch(SurveyActions.metaUpdated())
      } catch {
        // e.g. a reserved extra prop name: the error is shown by the service errors notification
      } finally {
        await refreshTaxonomy({ taxonomyUuid })
      }
    },
    [dispatch, refreshTaxonomy, surveyId]
  )
}
