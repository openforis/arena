import { useCallback, useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent } from 'react'

export const ASSISTANT_PANEL_DEFAULT_WIDTH = 420
export const ASSISTANT_PANEL_MIN_WIDTH = 320
export const ASSISTANT_PANEL_MAX_WIDTH = 1000
const KEY_STEP = 16
const STORAGE_KEY = 'arena.aiAssistant.panelWidth'

/**
 * Keeps a width within the allowed range.
 * @param {number} width - The requested width in px.
 * @returns {number} The width between the min and the max.
 */
export const clampAssistantPanelWidth = (width: number): number =>
  Math.round(Math.min(Math.max(width, ASSISTANT_PANEL_MIN_WIDTH), ASSISTANT_PANEL_MAX_WIDTH))

/**
 * Reads the width saved by the user (the default when missing, invalid or the storage is not available).
 */
const readStoredWidth = (): number => {
  try {
    const stored = Number(globalThis.localStorage?.getItem(STORAGE_KEY))
    return stored > 0 ? clampAssistantPanelWidth(stored) : ASSISTANT_PANEL_DEFAULT_WIDTH
  } catch {
    return ASSISTANT_PANEL_DEFAULT_WIDTH
  }
}

/**
 * Saves the width (best effort: the storage can be full or blocked).
 */
const storeWidth = (width: number): void => {
  try {
    globalThis.localStorage?.setItem(STORAGE_KEY, String(width))
  } catch {
    // the width is kept for the page session only
  }
}

type AssistantPanelResize = {
  width: number
  onPointerDown: (event: PointerEvent<HTMLElement>) => void
  onKeyDown: (event: KeyboardEvent<HTMLElement>) => void
  onDoubleClick: () => void
}

/**
 * Width of the assistant panel, changed by dragging its left edge or with the arrow keys (double click resets it);
 * remembered in the browser.
 * @returns {AssistantPanelResize} The width and the handlers of the resize handle.
 */
export const useAssistantPanelResize = (): AssistantPanelResize => {
  const [width, setWidthState] = useState<number>(readStoredWidth)
  const widthRef = useRef(width)

  const setWidth = useCallback((value: number): void => {
    const clamped = clampAssistantPanelWidth(value)
    widthRef.current = clamped
    setWidthState(clamped)
  }, [])

  const onPointerDown = useCallback(
    (event: PointerEvent<HTMLElement>): void => {
      if (event.button !== 0) return
      event.preventDefault()
      const handle = event.currentTarget
      handle.setPointerCapture(event.pointerId)
      const startX = event.clientX
      const startWidth = widthRef.current

      // the panel is docked on the right: moving the left edge to the left widens it
      const onMove = (moveEvent: globalThis.PointerEvent): void => setWidth(startWidth + startX - moveEvent.clientX)
      const onEnd = (): void => {
        storeWidth(widthRef.current)
        handle.removeEventListener('pointermove', onMove)
        handle.removeEventListener('pointerup', onEnd)
        handle.removeEventListener('pointercancel', onEnd)
      }
      handle.addEventListener('pointermove', onMove)
      handle.addEventListener('pointerup', onEnd)
      handle.addEventListener('pointercancel', onEnd)
    },
    [setWidth]
  )

  const onKeyDown = useCallback(
    (event: KeyboardEvent<HTMLElement>): void => {
      const delta = { ArrowLeft: KEY_STEP, ArrowRight: -KEY_STEP }[event.key]
      if (!delta) return
      event.preventDefault()
      setWidth(widthRef.current + delta)
      storeWidth(widthRef.current)
    },
    [setWidth]
  )

  const onDoubleClick = useCallback((): void => {
    setWidth(ASSISTANT_PANEL_DEFAULT_WIDTH)
    storeWidth(ASSISTANT_PANEL_DEFAULT_WIDTH)
  }, [setWidth])

  return { width, onPointerDown, onKeyDown, onDoubleClick }
}
