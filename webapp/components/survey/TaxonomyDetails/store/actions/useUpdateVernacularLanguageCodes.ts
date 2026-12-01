import { useCallback } from 'react'

import * as API from '@webapp/service/api'
import { useAppDispatch } from '@webapp/store'
import { SurveyActions, useSurveyId } from '@webapp/store/survey'

import { useRefreshTaxonomy } from './useRefreshTaxonomy'

export const useUpdateVernacularLanguageCodes = ({ setState }) => {
  const dispatch = useAppDispatch()
  const surveyId = useSurveyId()
  const refreshTaxonomy = useRefreshTaxonomy({ setState })

  return useCallback(
    async ({ taxonomyUuid, langCodes }: { taxonomyUuid: string; langCodes: string[] }) => {
      try {
        const taxonomy = await API.updateTaxonomyVernacularLanguageCodes({ surveyId, taxonomyUuid, langCodes })
        dispatch(SurveyActions.surveyTaxonomyUpdated(taxonomy))
        dispatch(SurveyActions.metaUpdated())
      } catch {
        // e.g. a language still used by vernacular names: the error is shown by the service errors notification
      } finally {
        await refreshTaxonomy({ taxonomyUuid })
      }
    },
    [dispatch, refreshTaxonomy, surveyId]
  )
}
