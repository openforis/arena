import { useCallback } from 'react'
import { useNavigate } from 'react-router'

import { appModuleUri, userModules } from '@webapp/app/appModules'

// id of the AI features section of the user profile page
export const userAiSettingsSectionId = 'user-edit-ai-features'

export type UserEditLocationState = { section?: string }

/**
 * Returns a function opening the logged-in user's profile scrolled to the AI features section.
 * @returns {Function} Navigates to the section.
 */
export const useOpenUserAiSettings = (): (() => void) => {
  const navigate = useNavigate()
  return useCallback(() => {
    const state: UserEditLocationState = { section: userAiSettingsSectionId }
    void navigate(appModuleUri(userModules.user), { state })
  }, [navigate])
}
