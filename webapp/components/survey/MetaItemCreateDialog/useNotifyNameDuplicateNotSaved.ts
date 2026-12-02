import { useCallback } from 'react'

import { useNotifyError } from '@webapp/components/hooks'

import { metaItemConfigByType, MetaItemType } from './metaItemTypes'

/**
 * Returns a function that tells the user that the (duplicate) name typed in the editor was not saved and must be changed.
 */
export const useNotifyNameDuplicateNotSaved = ({ metaItemType }: { metaItemType: MetaItemType }) => {
  const notifyError = useNotifyError()
  const { nameDuplicateNotSavedKey } = metaItemConfigByType[metaItemType]
  return useCallback(
    (name: string) => notifyError({ key: nameDuplicateNotSavedKey, params: { name } }),
    [nameDuplicateNotSavedKey, notifyError]
  )
}
