import { useEffect, useState } from 'react'

import { isAiSettingsFetchError } from '@webapp/components/ai/hooks/aiSettingsCache'
import { fetchAiSettingsOnce, useAiSettingsSnapshot } from '@webapp/components/ai/hooks/useAiFeatureEnabled'
import { useOpenUserAiSettings } from '@webapp/components/ai/hooks/useOpenUserAiSettings'
import { Button } from '@webapp/components/buttons'
import { useI18nT } from '@webapp/store/system'
import { TestId } from '@webapp/utils/testId'

import { closeAssistantPanel } from './assistantPanelActions'

/**
 * Body of the panel when no assistant area is turned on for the user: a warning with a link to the AI features of
 * the profile (nothing while the settings load).
 * @returns {React.ReactElement|null} The notice.
 */
export const AssistantOffNotice = () => {
  const t = useI18nT()
  const settings = useAiSettingsSnapshot()
  const openUserAiSettings = useOpenUserAiSettings()
  // a failed read is not cached (the snapshot stays null): its stand-in tells it apart from a read in flight
  const [readFailed, setReadFailed] = useState(false)

  useEffect(() => {
    if (settings) return undefined
    let active = true
    void fetchAiSettingsOnce().then((result) => {
      if (active) setReadFailed(isAiSettingsFetchError(result))
    })
    return () => {
      active = false
    }
  }, [settings])

  const loadFailed = !settings && readFailed
  if (!settings && !loadFailed) return null

  return (
    <div className="ai-assistant-panel__notice ai-assistant-panel__off" data-testid={TestId.aiAssistant.offNotice}>
      <p>{t(loadFailed ? 'aiAssistant.off.loadFailed' : 'aiAssistant.off.message')}</p>
      {!loadFailed && <p>{t('aiAssistant.off.hint')}</p>}
      <Button
        iconName="settings"
        iconSize={18}
        label="aiAssistant.off.openSettings"
        onClick={() => {
          closeAssistantPanel()
          openUserAiSettings()
        }}
        // filled, in the primary color: the way to turn the assistant on
        primary
        testId={TestId.aiAssistant.offOpenSettingsBtn}
        variant="contained"
      />
    </div>
  )
}
