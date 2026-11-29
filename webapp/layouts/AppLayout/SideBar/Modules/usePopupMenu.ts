import { useCallback, useEffect, useRef, useState } from 'react'

export type PopupMenuOpenParams = { module: Record<string, any>; anchorEl: HTMLElement; autoFocus: boolean }

// time to move the pointer from the sidebar to the popup menu before it closes
const closeDelay = 200

/**
 * State of the popup menu with the child modules of a root module, shown when the sidebar is collapsed.
 * It's hidden when the sidebar is expanded.
 */
export const usePopupMenu = ({ expanded }: { expanded: boolean }) => {
  const [state, setState] = useState<PopupMenuOpenParams | null>(null)
  const popupMenu = expanded ? null : state
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const cancelClose = useCallback(() => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current)
      closeTimeoutRef.current = null
    }
  }, [])

  const open = useCallback(
    (params: PopupMenuOpenParams) => {
      cancelClose()
      setState((prev) => {
        // keep the focus request of a menu already opened by the keyboard
        const autoFocus = params.autoFocus || (prev?.anchorEl === params.anchorEl && prev.autoFocus)
        return { ...params, autoFocus }
      })
    },
    [cancelClose]
  )

  const close = useCallback(
    ({ immediate = false }: { immediate?: boolean } = {}) => {
      cancelClose()
      if (immediate) {
        setState(null)
      } else {
        closeTimeoutRef.current = setTimeout(() => {
          closeTimeoutRef.current = null
          setState(null)
        }, closeDelay)
      }
    },
    [cancelClose]
  )

  useEffect(() => cancelClose, [cancelClose])

  return { popupMenu, open, close, cancelClose }
}
