import { useCallback, useEffect, useRef, useState } from 'react'

import * as Category from '@core/survey/category'
import { notifySuggestionEvent } from '@webapp/ai/suggestions/suggestionEvents'
import { useIsCategoriesRoute, useOnBrowserBack } from '@webapp/components/hooks'
import {
  metaItemTypes,
  useIsMetaItemNameDuplicate,
  useNotifyNameDuplicateNotSaved,
} from '@webapp/components/survey/MetaItemCreateDialog'
import { useAuthCanEditSurvey } from '@webapp/store/user'

import { useActions } from './actions'
import { State } from './state'

export const useLocalState = (props) => {
  const { categoryUuid, onCategoryUpdate, onNameDuplicateChange } = props

  const inCategoriesPath = useIsCategoriesRoute()
  const canEdit = useAuthCanEditSurvey()

  const [state, setState] = useState({})

  const Actions = useActions({ setState })

  const categoryCleaned = State.isCleaned(state)

  const category = State.getCategory(state)
  const categoryName = category ? Category.getName(category) : ''
  // the name typed in the editor is used by another category: it's not saved
  const nameDuplicate = useIsMetaItemNameDuplicate({
    metaItemType: metaItemTypes.category,
    name: categoryName,
    uuid: category ? Category.getUuid(category) : null,
  })
  const notifyNameDuplicateNotSaved = useNotifyNameDuplicateNotSaved({ metaItemType: metaItemTypes.category })

  // read by the browser back handler (registered once)
  const nameDuplicateRef = useRef({ nameDuplicate, categoryName })
  useEffect(() => {
    nameDuplicateRef.current = { nameDuplicate, categoryName }
  }, [nameDuplicate, categoryName])

  // the parent (e.g. a panel) can't be closed while the name is a duplicate
  const nameDuplicateValue = nameDuplicate ? categoryName : null
  useEffect(() => {
    onNameDuplicateChange?.(nameDuplicateValue)
  }, [nameDuplicateValue, onNameDuplicateChange])

  useEffect(() => {
    void (async () => {
      await Actions.init({ categoryUuid, onCategoryUpdate })
    })()
    // labels typed in the editor change the missing counts (suggestion 6)
    return () => notifySuggestionEvent({ type: 'categoryEditorLeft' })
  }, [])

  const cleanupCategory = useCallback(async () => {
    const { nameDuplicate: nameDuplicateCurrent, categoryName: categoryNameCurrent } = nameDuplicateRef.current
    if (nameDuplicateCurrent) {
      notifyNameDuplicateNotSaved(categoryNameCurrent)
      return false // stays in the editor
    }
    return Actions.cleanupCategory({ categoryUuid })
  }, [])

  useOnBrowserBack({
    active: inCategoriesPath && canEdit && !categoryCleaned,
    onBack: cleanupCategory,
  })

  return { state, setState, nameDuplicate }
}
