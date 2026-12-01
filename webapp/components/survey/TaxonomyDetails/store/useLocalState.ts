import { useCallback, useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router'

import * as A from '@core/arena'
import * as Taxonomy from '@core/survey/taxonomy'
import { useIsTaxonomiesRoute, useOnBrowserBack } from '@webapp/components/hooks'
import {
  metaItemTypes,
  useIsMetaItemNameDuplicate,
  useNotifyNameDuplicateNotSaved,
} from '@webapp/components/survey/MetaItemCreateDialog'
import { useAuthCanEditSurvey } from '@webapp/store/user'

import { useActions } from './actions'
import { State } from './state'

export const useLocalState = (props) => {
  const { taxonomyUuid: taxonomyUuidProp, onNameDuplicateChange } = props
  const { taxonomyUuid: taxonomyUuidParam } = useParams()

  const taxonomyUuid = taxonomyUuidParam || taxonomyUuidProp

  const isTaxonomiesRoute = useIsTaxonomiesRoute()
  const canEdit = useAuthCanEditSurvey()

  const [state, setState] = useState({})

  const Actions = useActions({ setState })

  const taxonomy = State.getTaxonomy(state)
  const taxonomyName = A.isEmpty(taxonomy) ? '' : Taxonomy.getName(taxonomy)
  // the name typed in the editor is used by another taxonomy: it's not saved
  const nameDuplicate = useIsMetaItemNameDuplicate({
    metaItemType: metaItemTypes.taxonomy,
    name: taxonomyName,
    uuid: taxonomyUuid,
  })
  const notifyNameDuplicateNotSaved = useNotifyNameDuplicateNotSaved({ metaItemType: metaItemTypes.taxonomy })

  // read by the browser back handler (registered once)
  const nameDuplicateRef = useRef({ nameDuplicate, taxonomyName })
  useEffect(() => {
    nameDuplicateRef.current = { nameDuplicate, taxonomyName }
  }, [nameDuplicate, taxonomyName])

  // the parent (e.g. a panel) can't be closed while the name is a duplicate
  const nameDuplicateValue = nameDuplicate ? taxonomyName : null
  useEffect(() => {
    onNameDuplicateChange?.(nameDuplicateValue)
  }, [nameDuplicateValue, onNameDuplicateChange])

  useEffect(() => {
    Actions.init({ taxonomyUuid })
  }, [])

  /**
   * Tells the user to change the name if it's a duplicate (not saved).
   * @returns True if the editor can be left.
   */
  const checkCanLeave = useCallback(() => {
    const { nameDuplicate: nameDuplicateCurrent, taxonomyName: taxonomyNameCurrent } = nameDuplicateRef.current
    if (nameDuplicateCurrent) {
      notifyNameDuplicateNotSaved(taxonomyNameCurrent)
      return false
    }
    return true
  }, [notifyNameDuplicateNotSaved])

  const onBrowserBack = useCallback(async () => {
    if (!checkCanLeave()) return false // stays in the editor
    return Actions.deleteTaxonomyIfEmpty({ taxonomyUuid })
  }, [Actions, checkCanLeave, taxonomyUuid])

  useOnBrowserBack({
    active:
      isTaxonomiesRoute && canEdit && ((State.isTaxonomyEmpty(state) && !State.isDeleted(state)) || nameDuplicate),
    onBack: onBrowserBack,
  })

  return { state, Actions, nameDuplicate, checkCanLeave }
}
