import { useMediaQuery } from '@mui/material'
import type { Theme } from '@mui/material/styles'

import { useIsSidebarOpened } from '@webapp/service/storage/sidebar'

const compactQuery = (theme: Theme) => theme.breakpoints.down('md')

/**
 * Sidebar layout: on small screens (compact) the sidebar is always a rail, expanded as an overlay drawer.
 */
export const useSidebarLayout = (): { compact: boolean; expanded: boolean } => {
  const opened = useIsSidebarOpened()
  const compact = useMediaQuery(compactQuery, { noSsr: true })
  return { compact, expanded: opened && !compact }
}
