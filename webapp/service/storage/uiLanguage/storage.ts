import { createLocalStorageItem } from '../localStorageItem'

// language code chosen in this browser (e.g. in the guest views), stored as a plain string
const uiLanguageItem = createLocalStorageItem<string | null>({
  key: 'ui-language',
  defaultValue: null,
  isValid: (value): value is string => typeof value === 'string',
  format: 'string',
})

/**
 * Reads the UI language chosen in this browser (e.g. in the guest views).
 *
 * @returns {string | null} The stored language code, or null if not set or storage is not available.
 */
export const getUILanguage = (): string | null => uiLanguageItem.get()

/**
 * Stores the UI language chosen in this browser.
 */
export const setUILanguage = (lang: string): void => uiLanguageItem.set(lang)
