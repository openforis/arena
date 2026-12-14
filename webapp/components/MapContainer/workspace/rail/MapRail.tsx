import { useId, useRef, useState } from 'react'
import classNames from 'classnames'
import type { KeyboardEvent, ReactElement } from 'react'

import { AppIcon } from '@webapp/components/AppIcon'
import { type PanelWidths, usePanelResize } from '@webapp/components/hooks'
import { IconButton } from '@webapp/components/ui'
import { useI18nT } from '@webapp/store/system'
import { TestId } from '@webapp/utils/testId'
import { useMapWorkspace, WorkspaceLeafletProvider } from '../MapWorkspaceContext'
import type { MapRailTab } from '../mapWorkspaceTypes'

const DEFAULT_PANEL_WIDTH = 288
// a width per tab, resized from the right edge of the panel
const PANEL_RESIZE_OPTIONS = { minWidth: 200, maxWidth: 720, edge: 'right' } as const
const KEY_STEPS: Record<string, number> = { ArrowDown: 1, ArrowUp: -1 }

/**
 * Left rail: vertical tabs and their panels. Every panel stays mounted (hidden when not selected), so the
 * Leaflet layers control moved into the Layers tab is never destroyed.
 */
export const MapRail = ({ tabs }: { tabs: MapRailTab[] }): ReactElement => {
  const t = useI18nT()
  const { railTab, dispatch } = useMapWorkspace()
  const baseId = useId()
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  // the widths last for the page session
  const [panelWidths, setPanelWidths] = useState<PanelWidths>({})
  const panelResize = usePanelResize({ ...PANEL_RESIZE_OPTIONS, widthsState: [panelWidths, setPanelWidths] })
  // roving tab index: the selected tab (or the first one when the rail is collapsed) is the tab stop
  const tabStopIndex = Math.max(
    tabs.findIndex((tab) => tab.key === railTab),
    0
  )

  /**
   * Moves the focus between the tabs with the arrow keys.
   */
  const onTabsKeyDown = (event: KeyboardEvent<HTMLDivElement>): void => {
    const step = KEY_STEPS[event.key]
    if (!step) return
    event.preventDefault()
    const focusedIndex = tabRefs.current.indexOf(document.activeElement as HTMLButtonElement)
    const nextIndex = (Math.max(focusedIndex, 0) + step + tabs.length) % tabs.length
    tabRefs.current[nextIndex]?.focus()
  }

  return (
    <div className="map-rail" data-testid={TestId.mapWorkspace.rail}>
      <div
        className="map-rail__tabs"
        role="tablist"
        tabIndex={-1}
        aria-orientation="vertical"
        aria-label={t('map:mapWorkspace.rail.label')}
        onKeyDown={onTabsKeyDown}
      >
        {tabs.map((tab, index) => {
          const selected = tab.key === railTab
          return (
            <button
              key={tab.key}
              ref={(element) => {
                tabRefs.current[index] = element
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${tab.key}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${tab.key}`}
              tabIndex={index === tabStopIndex ? 0 : -1}
              className={classNames('map-rail__tab', { 'map-rail__tab--selected': selected })}
              data-testid={TestId.mapWorkspace.railTab(tab.key)}
              onClick={() => dispatch({ type: 'toggleRailTab', tab: tab.key })}
            >
              <AppIcon name={tab.iconName} />
              <span className="map-rail__tab-label">{t(tab.labelKey)}</span>
            </button>
          )
        })}
      </div>
      {tabs.map((tab) => {
        const defaultWidth = tab.width ?? DEFAULT_PANEL_WIDTH
        const width = panelResize.getWidth(tab.key, defaultWidth)
        return (
          <section
            key={tab.key}
            id={`${baseId}-panel-${tab.key}`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${tab.key}`}
            hidden={tab.key !== railTab}
            className="map-rail__panel"
            style={{ width }}
            data-testid={TestId.mapWorkspace.railPanel(tab.key)}
          >
            <header className="map-rail__panel-header">
              <h2 className="map-rail__panel-title">{t(tab.titleKey ?? tab.labelKey)}</h2>
              <IconButton
                size="small"
                aria-label={t('map:mapWorkspace.rail.close')}
                onClick={() => dispatch({ type: 'closeRail' })}
              >
                <AppIcon name="arrowBack" size={14} aria-hidden="true" />
              </IconButton>
            </header>
            <div className="map-rail__panel-body">
              <WorkspaceLeafletProvider>{tab.content}</WorkspaceLeafletProvider>
            </div>
            <div
              {...panelResize.getHandleProps(tab.key, defaultWidth)}
              className="map-rail__panel-resize-handle"
              aria-label={t('map:mapWorkspace.rail.resize')}
              data-testid={TestId.mapWorkspace.railPanelResizeHandle(tab.key)}
            />
          </section>
        )
      })}
    </div>
  )
}
