import { useLocalStorageItem } from '@webapp/components/hooks/useLocalStorageItem'

import { sidebarOpenedItem } from './storage'

/**
 * Returns the sidebar expanded preference, stored in the browser.
 */
export const useIsSidebarOpened = (): boolean => useLocalStorageItem(sidebarOpenedItem)[0]
