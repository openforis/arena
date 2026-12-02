import { useCallback } from 'react'

import * as Taxonomy from '@core/survey/taxonomy'
import * as API from '@webapp/service/api'
import { useAppDispatch } from '@webapp/store'
import { SurveyActions, useSurveyId } from '@webapp/store/survey'
import { cancelDebouncedAction, debounceAction } from '@webapp/utils/reduxUtils'
import { State } from '../state'

export const useUpdate = ({ setState }) => {
  const dispatch = useAppDispatch()
  const surveyId = useSurveyId()

  // persist false: the value is only kept in the editor (e.g. a duplicate name), the stored one is not changed
  return useCallback(({ key, value, state, persist = true }) => {
    const taxonomy = State.getTaxonomy(state)
    const taxonomyUuid = Taxonomy.getUuid(taxonomy)
    const debounceKey = `taxonomy_updated_${taxonomyUuid}_${key}`

    setState((statePrev) => {
      const taxonomyPrev = State.getTaxonomy(statePrev)
      const taxonomyUpdated = State.assocTaxonomyProp({ key, value })(taxonomyPrev)
      return State.assocTaxonomy(taxonomyUpdated)(statePrev)
    })

    if (!persist) {
      cancelDebouncedAction(debounceKey)
      return
    }

    const action = async () => {
      await API.updateTaxonomy({
        surveyId,
        taxonomyUuid,
        data: { key, value },
      })
    }

    const taxonomyUpdated = State.assocTaxonomyProp({ key, value })(taxonomy)
    dispatch(SurveyActions.surveyTaxonomyUpdated(taxonomyUpdated))
    dispatch(SurveyActions.metaUpdated())
    dispatch(debounceAction(action, debounceKey))
  }, [])
}
