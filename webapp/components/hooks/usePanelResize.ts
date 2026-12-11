import type { Dispatch, KeyboardEvent, PointerEvent, SetStateAction } from 'react'

const KEY_STEP = 16

// the edge the handle sits on: dragging it outwards (or the arrow key pointing outwards) widens the panel
export type PanelResizeEdge = 'left' | 'right'

export type PanelResizeOptions = {
  minWidth: number
  maxWidth: number
  edge: PanelResizeEdge
  // where the widths are kept: useState for the page session, or the hook of a localStorage item to remember them
  widthsState: [PanelWidths, Dispatch<SetStateAction<PanelWidths>>]
}

// width of each panel changed by the user (the panels not in it have their default width)
export type PanelWidths = Record<string, number>

// a focusable separator with its value: the accessible pattern of a resize handle
export type PanelResizeHandleProps = {
  role: 'separator'
  tabIndex: 0
  'aria-orientation': 'vertical'
  'aria-valuemin': number
  'aria-valuemax': number
  'aria-valuenow': number
  onDoubleClick: () => void
  onKeyDown: (event: KeyboardEvent<HTMLElement>) => void
  onPointerDown: (event: PointerEvent<HTMLElement>) => void
}

export type PanelResize = {
  getWidth: (panelKey: string, defaultWidth: number) => number
  getHandleProps: (panelKey: string, defaultWidth: number) => PanelResizeHandleProps
}

/**
 * Keeps a width within the allowed range, rounded to whole pixels.
 */
export const clampPanelWidth = ({
  width,
  minWidth,
  maxWidth,
}: {
  width: number
  minWidth: number
  maxWidth: number
}): number => Math.round(Math.min(Math.max(width, minWidth), maxWidth))

/**
 * Tells whether a value (e.g. read from the storage) holds panel widths.
 */
export const isPanelWidths = (value: unknown): value is PanelWidths =>
  typeof value === 'object' && value !== null && Object.values(value).every((width) => typeof width === 'number')

/**
 * Widths of resizable panels (one per key), changed by dragging the handle on their edge or with the arrow keys; a
 * double click on the handle restores the default width.
 * @returns {PanelResize} The width getter and the props of the resize handle (a focusable separator).
 */
export const usePanelResize = ({ minWidth, maxWidth, edge, widthsState }: PanelResizeOptions): PanelResize => {
  const [widths, setWidths] = widthsState
  const direction = edge === 'right' ? 1 : -1

  const setWidth = (panelKey: string, width: number): void =>
    setWidths((prev) => ({ ...prev, [panelKey]: clampPanelWidth({ width, minWidth, maxWidth }) }))

  // a stored width can be out of range if the limits changed since it was saved
  const getWidth = (panelKey: string, defaultWidth: number): number =>
    panelKey in widths ? clampPanelWidth({ width: widths[panelKey], minWidth, maxWidth }) : defaultWidth

  const getHandleProps = (panelKey: string, defaultWidth: number): PanelResizeHandleProps => {
    const width = getWidth(panelKey, defaultWidth)

    const onPointerDown = (event: PointerEvent<HTMLElement>): void => {
      if (event.button !== 0) return
      event.preventDefault()
      const handle = event.currentTarget
      handle.setPointerCapture(event.pointerId)
      const startX = event.clientX

      const onMove = (moveEvent: globalThis.PointerEvent): void =>
        setWidth(panelKey, width + direction * (moveEvent.clientX - startX))
      const onEnd = (): void => {
        handle.removeEventListener('pointermove', onMove)
        handle.removeEventListener('pointerup', onEnd)
        handle.removeEventListener('pointercancel', onEnd)
      }
      handle.addEventListener('pointermove', onMove)
      handle.addEventListener('pointerup', onEnd)
      handle.addEventListener('pointercancel', onEnd)
    }

    const onKeyDown = (event: KeyboardEvent<HTMLElement>): void => {
      const step = { ArrowLeft: -KEY_STEP, ArrowRight: KEY_STEP }[event.key]
      if (!step) return
      event.preventDefault()
      setWidth(panelKey, width + direction * step)
    }

    const onDoubleClick = (): void => setWidths(({ [panelKey]: _removed, ...others }) => others)

    return {
      role: 'separator',
      tabIndex: 0,
      'aria-orientation': 'vertical',
      'aria-valuemin': minWidth,
      'aria-valuemax': maxWidth,
      'aria-valuenow': width,
      onDoubleClick,
      onKeyDown,
      onPointerDown,
    }
  }

  return { getWidth, getHandleProps }
}
