import './SideBar.scss'

import { useState } from 'react'
import classNames from 'classnames'
import { useLocation } from 'react-router'

import { Drawer } from '@webapp/components/ui'
import { SidebarActions } from '@webapp/service/storage/sidebar'
import { useIsSurveyDirty, useSurveyInfo } from '@webapp/store/survey'
import { useUser } from '@webapp/store/user'

import Modules from './Modules'
import { SideBarToggleButton } from './SideBarToggleButton'
import { useSidebarLayout } from './useSidebarLayout'
import Version from './Version'

type SideBarContentProps = { expanded: boolean; onToggle: () => void }

const SideBarContent = (props: SideBarContentProps) => {
  const { expanded, onToggle } = props
  const { pathname } = useLocation()
  const user = useUser()
  const surveyInfo = useSurveyInfo()
  const surveyIsDirty = useIsSurveyDirty()

  return (
    <>
      <div className="sidebar__header">
        <SideBarToggleButton expanded={expanded} onClick={onToggle} />
      </div>
      <Modules
        expanded={expanded}
        pathname={pathname}
        surveyInfo={surveyInfo}
        surveyIsDirty={surveyIsDirty}
        user={user}
      />
      {expanded && <Version />}
    </>
  )
}

/**
 * App sidebar (MUI "mini variant" drawer): a rail with the module icons, expanded with the module labels.
 * On small screens the rail is expanded as an overlay drawer, without changing the stored preference.
 */
const SideBar = () => {
  const { pathname } = useLocation()
  const { compact, expanded } = useSidebarLayout()

  // the overlay closes when a module is reached
  const [overlay, setOverlay] = useState({ open: false, pathname })
  const overlayOpen = compact && overlay.open && overlay.pathname === pathname
  const setOverlayOpen = (open: boolean) => setOverlay({ open, pathname })

  return (
    <>
      <Drawer className={classNames('sidebar', { opened: expanded })} variant="permanent">
        <SideBarContent
          expanded={expanded}
          onToggle={compact ? () => setOverlayOpen(!overlayOpen) : SidebarActions.toggleSidebar}
        />
      </Drawer>
      {compact && (
        <Drawer
          className="sidebar sidebar--overlay opened"
          open={overlayOpen}
          variant="temporary"
          onClose={() => setOverlayOpen(false)}
        >
          <SideBarContent expanded onToggle={() => setOverlayOpen(false)} />
        </Drawer>
      )}
    </>
  )
}

export default SideBar
