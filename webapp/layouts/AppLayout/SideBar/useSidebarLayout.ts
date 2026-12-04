import { useIsScreenSmallerThan } from '@webapp/components/ui'
import { useIsSidebarOpened } from '@webapp/service/storage/sidebar'

/**
 * Sidebar layout: on small screens (compact) the sidebar is always a rail, expanded as an overlay drawer.
 */
export const useSidebarLayout = (): { compact: boolean; expanded: boolean } => {
  const opened = useIsSidebarOpened()
  const compact = useIsScreenSmallerThan('md')
  return { compact, expanded: opened && !compact }
}
