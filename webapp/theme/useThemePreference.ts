import { useLocalStorageItem } from '@webapp/components/hooks/useLocalStorageItem'

import { themePreferenceItem } from './themeMode'

/**
 * Theme preference stored in the browser and its setter (every component using it gets the change).
 */
export const useThemePreference = () => useLocalStorageItem(themePreferenceItem)
