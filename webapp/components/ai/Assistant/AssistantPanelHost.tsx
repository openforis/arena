import React, { Suspense, useEffect, useState } from 'react'
import { useLocation } from 'react-router'

import type { ArenaUuid } from '@openforis/arena-core'

import * as User from '@core/user/user'
import { useSurveyId } from '@webapp/store/survey'
import { useSystemConfigAiFeaturesEnabled } from '@webapp/store/system'
import { useUser } from '@webapp/store/user'

import { isAnalysisRoute } from './analysis/analysisArea'
import { pickArea } from './assistantAreas'
import { assistantPanelStore } from './assistantPanelStore'
import { assistantTurnRegistry } from './assistantTurnRegistry'
import { isCleaningRoute } from './cleaning/cleaningArea'
import { useExplorerEditMode } from './cleaning/useCleaningArea'
import { SuggestionsHost } from './suggestions/SuggestionsHost'
import { useAssistantAreas } from './useAssistantAreas'
import { useAssistantPanel } from './useAssistantPanel'

// the panel, the agent and the AI SDK load on the first open
const AssistantPanel = React.lazy(() => import('./AssistantPanel'))

/**
 * Keeps the selected area valid, always mounts the suggestions host, and mounts the panel after the first open (it
 * stays mounted, so closing the panel doesn't stop a running answer).
 * @returns {React.ReactElement} The host and the panel.
 */
export const AssistantPanelHost = () => {
  const { statuses, module } = useAssistantAreas()
  const { open, area, userSelectedArea, view } = useAssistantPanel()
  const [mounted, setMounted] = useState(open)
  // as the header button: with every area off the panel shows how to turn them on
  const shown = useSystemConfigAiFeaturesEnabled()
  const { pathname } = useLocation()
  const explorerEditMode = useExplorerEditMode()
  const user = useUser()
  const userUuid: ArenaUuid | null = user ? User.getUuid(user) : null
  const surveyId: number | null = useSurveyId() ?? null

  // mounted on the first open, then kept
  if (open && !mounted) setMounted(true)

  useEffect(() => {
    if (!shown && open) assistantPanelStore.close()
  }, [open, shown])

  // the open conversation of each area is remembered per user and survey
  useEffect(() => {
    assistantPanelStore.setScope(userUuid ? { userUuid, surveyId } : null)
  }, [surveyId, userUuid])

  useEffect(() => {
    const next = pickArea({
      statuses,
      current: area,
      panelOpen: open,
      userSelectedArea,
      currentInUse: view !== 'home',
      module,
      analysisRoute: isAnalysisRoute(pathname),
      cleaningRoute: isCleaningRoute({ pathname, explorerEditMode }),
    })
    // a running answer keeps its area: another one would hide it and its Stop button would stop it unseen
    if (next !== area && !assistantTurnRegistry.isRunning()) assistantPanelStore.setArea(next)
  }, [area, explorerEditMode, module, open, pathname, statuses, userSelectedArea, view])

  return (
    <>
      <SuggestionsHost module={module} statuses={statuses} />
      {mounted && shown && (
        <Suspense fallback={null}>
          <AssistantPanel statuses={statuses} />
        </Suspense>
      )}
    </>
  )
}
