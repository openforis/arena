import './AssistantButton.scss'

import { useEffect } from 'react'

import { Button } from '@webapp/components/buttons'
import { useI18nT, useSystemConfigAiFeaturesEnabled } from '@webapp/store/system'
import { TestId } from '@webapp/utils/testId'

import { toggleAssistantPanel } from './assistantPanelActions'
import { getAssistantButtonLabel } from './suggestions/suggestionsModel'
import { useVisibleSuggestions } from './suggestions/useVisibleSuggestions'
import { useAssistantPanel } from './useAssistantPanel'

/**
 * Returns true for Ctrl/Cmd + . .
 */
const isToggleShortcut = (event: KeyboardEvent): boolean => (event.ctrlKey || event.metaKey) && event.key === '.'

/**
 * Header button of the assistant (Ctrl/Cmd + . toggles the panel), with a dot while suggestions wait. Shown whenever AI
 * is enabled on the server: with every area turned off in the profile, the panel says so and links to the settings.
 * @returns {React.ReactElement|null} The button.
 */
export const AssistantButton = () => {
  const t = useI18nT()
  const shown = useSystemConfigAiFeaturesEnabled()
  const { open } = useAssistantPanel()
  const { all: suggestions } = useVisibleSuggestions()

  useEffect(() => {
    if (!shown) return undefined
    /**
     * Toggles the panel on the shortcut.
     */
    const onKeyDown = (event: KeyboardEvent) => {
      if (!isToggleShortcut(event)) return
      event.preventDefault()
      toggleAssistantPanel()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [shown])

  if (!shown) return null

  return (
    <span className="ai-assistant-btn">
      <Button
        active={open}
        aria-expanded={open}
        aria-label={getAssistantButtonLabel({ count: suggestions.length, t })}
        iconName="magicWand"
        iconSize={16}
        onClick={toggleAssistantPanel}
        testId={TestId.aiAssistant.openBtn}
        title="aiAssistant.open"
        variant="text"
      />
      {suggestions.length > 0 && (
        <span aria-hidden="true" className="ai-assistant-btn__dot" data-testid={TestId.aiAssistant.suggestionsDot} />
      )}
    </span>
  )
}
