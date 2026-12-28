import { useCallback } from 'react'

import type { ArenaUuid } from '@openforis/arena-core'

import * as API from '@webapp/service/api'
import { useAppDispatch } from '@webapp/store'
import { SurveyActions, useSurveyId } from '@webapp/store/survey'

import { useRefreshTaxonomy } from './useRefreshTaxonomy'

export const useUpdateVernacularLanguageCodes = ({ setState }) => {
  const dispatch = useAppDispatch()
  const surveyId = useSurveyId()
  const refreshTaxonomy = useRefreshTaxonomy({ setState })

  return useCallback(
    async ({
      taxonomyUuid,
      langCodes,
      deleteUnpublishedVernacularNames = false,
    }: {
      taxonomyUuid: ArenaUuid
      langCodes: string[]
      deleteUnpublishedVernacularNames?: boolean
    }) => {
      try {
        const taxonomy = await API.updateTaxonomyVernacularLanguageCodes({
          surveyId,
          taxonomyUuid,
          langCodes,
          deleteUnpublishedVernacularNames,
        })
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
