import { useEffect, useState } from 'react'

import { getSystemThemeMode, onSystemThemeModeChange, type ThemePreference, themePreferences } from './themeMode'
import type { ThemeMode } from './tokens'
import { useThemePreference } from './useThemePreference'

type UseThemeModeResult = {
  mode: ThemeMode
  preference: ThemePreference
  setPreference: (preference: ThemePreference) => void
}

/**
 * Returns the current theme preference and resolved mode, kept in sync with storage and system color scheme changes.
 *
 * @returns {UseThemeModeResult} Theme preference, mode and setter.
 */
export const useThemeMode = (): UseThemeModeResult => {
  const [preference, setPreference] = useThemePreference()
  const [systemMode, setSystemMode] = useState<ThemeMode>(getSystemThemeMode)

  useEffect(() => onSystemThemeModeChange(() => setSystemMode(getSystemThemeMode())), [])

  const mode = preference === themePreferences.system ? systemMode : preference
  return { mode, preference, setPreference }
}
