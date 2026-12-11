import { createLocalStorageItem } from '@webapp/service/storage/localStorageItem'

import { type ThemeMode, themeModes } from './tokens'

export const themePreferences = {
  ...themeModes,
  system: 'system',
} as const

export type ThemePreference = (typeof themePreferences)[keyof typeof themePreferences]

const darkColorSchemeQuery = '(prefers-color-scheme: dark)'

const isThemePreference = (value: unknown): value is ThemePreference =>
  Object.values(themePreferences).includes(value as ThemePreference)

// stored as a plain string (defaults to light)
export const themePreferenceItem = createLocalStorageItem<ThemePreference>({
  key: 'theme',
  defaultValue: themePreferences.light,
  isValid: isThemePreference,
  format: 'string',
})

/**
 * Reads the theme preference stored in the browser (defaults to light).
 */
export const getThemePreference = (): ThemePreference => themePreferenceItem.get()

/**
 * Detects the color scheme preferred by the operating system.
 */
export const getSystemThemeMode = (): ThemeMode =>
  window.matchMedia?.(darkColorSchemeQuery).matches ? themeModes.dark : themeModes.light

/**
 * Resolves a preference into an actual theme mode.
 *
 * @param {ThemePreference} preference - The theme preference.
 * @returns {ThemeMode} The theme mode to apply.
 */
export const resolveThemeMode = (preference: ThemePreference): ThemeMode =>
  preference === themePreferences.system ? getSystemThemeMode() : preference

/**
 * Applies the theme mode to the document (selects the CSS custom properties set defined in `themes.scss`).
 *
 * @param {ThemeMode} mode - The theme mode.
 */
export const applyThemeMode = (mode: ThemeMode): void => {
  document.documentElement.dataset.theme = mode
}

/**
 * Subscribes to changes of the system color scheme.
 *
 * @param {Function} listener - Called when the system color scheme changes.
 * @returns {Function} Unsubscribe function.
 */
export const onSystemThemeModeChange = (listener: () => void): (() => void) => {
  const mediaQueryList = window.matchMedia?.(darkColorSchemeQuery)
  mediaQueryList?.addEventListener('change', listener)
  return () => mediaQueryList?.removeEventListener('change', listener)
}
