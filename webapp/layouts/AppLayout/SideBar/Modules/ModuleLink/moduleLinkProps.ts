import type { MouseEvent } from 'react'
import { Link } from 'react-router'

import * as SideBarModule from '../utils'

const preventDefault = (event: MouseEvent) => event.preventDefault()

/**
 * Props making a MUI list or menu item a link to the module (external links open in a named browser tab).
 */
export const getModuleLinkProps = ({ module, active }: { module: Record<string, any>; active: boolean }) => {
  const key = SideBarModule.getKey(module)
  const uri = SideBarModule.getUri(module)
  if (SideBarModule.isExternal(module)) {
    return { component: 'a', href: uri, target: `openforis_arena_${key}`, rel: 'noopener noreferrer' } as const
  }
  // the link to the current page does nothing, instead of pushing the same page in the history again
  return {
    component: Link,
    to: { pathname: uri },
    'aria-current': active ? ('page' as const) : undefined,
    onClick: active ? preventDefault : undefined,
  }
}
