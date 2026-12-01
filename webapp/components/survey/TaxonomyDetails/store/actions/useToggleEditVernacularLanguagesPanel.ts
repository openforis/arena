import { useCallback } from 'react'

import { State } from '../state'

export const useToggleEditVernacularLanguagesPanel = ({ setState }) =>
  useCallback(
    () =>
      setState((statePrev) => {
        const editingPrev = State.isEditingVernacularLanguages(statePrev)
        return State.assocEditingVernacularLanguages(!editingPrev)(statePrev)
      }),
    [setState]
  )
