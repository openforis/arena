import { useSyncExternalStore } from 'react'

import * as SidebarStorage from './storage'

const subscribe = (onChange: () => void) => {
  window.addEventListener(SidebarStorage.eventTypes.toggle, onChange)
  return () => window.removeEventListener(SidebarStorage.eventTypes.toggle, onChange)
}

/**
 * Returns the sidebar expanded preference, stored in the local storage.
 */
export const useIsSidebarOpened = (): boolean => useSyncExternalStore(subscribe, SidebarStorage.isSidebarOpened)
