import { useCallback, useSyncExternalStore } from 'react'
import type { Dispatch, SetStateAction } from 'react'

import type { LocalStorageItem } from '@webapp/service/storage/localStorageItem'

/**
 * Value of a localStorage item and its setter, as useState; every component using the item gets its changes.
 */
export const useLocalStorageItem = <T>(item: LocalStorageItem<T>): [T, Dispatch<SetStateAction<T>>] => {
  const value = useSyncExternalStore(item.subscribe, item.get)
  const setValue = useCallback(
    (action: SetStateAction<T>): void =>
      item.set(typeof action === 'function' ? (action as (prev: T) => T)(item.get()) : action),
    [item]
  )
  return [value, setValue]
}
