import { useCallback } from 'react'
import { useNavigate } from 'react-router'

import { refreshAiCapabilities } from '@webapp/ai/engines/capabilitiesStore'
import type { AiUnavailableAction } from '@webapp/ai/engines/featureAvailability'
import { appModuleUri, homeModules } from '@webapp/app/appModules'
import { useOpenUserAiSettings } from '@webapp/components/ai/hooks/useOpenUserAiSettings'

/**
 * Returns the handler of the not-available and engine error actions.
 * @returns {Function} Runs an action: re-probe, or open the user's AI settings or the survey AI policy tab.
 */
export const useAiEngineActions = (): ((action: AiUnavailableAction) => Promise<void>) => {
  const navigate = useNavigate()
  const openUserAiSettings = useOpenUserAiSettings()
  return useCallback(
    async (action: AiUnavailableAction): Promise<void> => {
      if (action === 'retry') {
        await refreshAiCapabilities()
      } else if (action === 'changePolicy') {
        void navigate(appModuleUri(homeModules.surveyInfo), { state: { tab: 'aiPolicy' } })
      } else {
        // openSettings: the provider list in the user's profile
        openUserAiSettings()
      }
    },
    [navigate, openUserAiSettings]
  )
}
