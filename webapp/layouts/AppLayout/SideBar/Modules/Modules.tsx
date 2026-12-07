import { useId } from 'react'

import type { ArenaUser } from '@openforis/arena-core'

import { List } from '@webapp/components/ui'
import { useI18n, useLang } from '@webapp/store/system'
import { useHasMessageNotifications } from '@webapp/store/ui'

import ModuleItem from './ModuleItem'
import PopupMenu from './PopupMenu'
import { usePopupMenu } from './usePopupMenu'
import * as SideBarModule from './utils'

type ModulesProps = {
  expanded: boolean
  pathname: string
  surveyInfo?: Record<string, any>
  surveyIsDirty?: boolean
  user?: ArenaUser
}

/**
 * Main navigation: the app modules the user can access.
 */
const Modules = (props: ModulesProps) => {
  const { expanded, pathname, surveyInfo = null, surveyIsDirty = false, user = null } = props

  const i18n = useI18n()
  const lang = useLang()
  const popupMenuId = useId()
  const { popupMenu, open: openPopupMenu, close: closePopupMenu, cancelClose } = usePopupMenu({ expanded })

  const hasMessageNotifications = useHasMessageNotifications()

  const modules = SideBarModule.getModulesHierarchy(user, surveyInfo, lang, { hasMessageNotifications }).filter(
    (module) => !SideBarModule.isHidden(module)
  )
  const popupMenuModuleKey = popupMenu ? SideBarModule.getKey(popupMenu.module) : null
  // the module in the popup menu could have been hidden in the meantime (e.g. survey changed)
  const popupMenuModule = modules.find((module) => SideBarModule.getKey(module) === popupMenuModuleKey)

  return (
    <nav aria-label={i18n.t('sidebar.navigation')} className="sidebar__modules">
      <List disablePadding>
        {modules.map((module) => {
          const key = SideBarModule.getKey(module)
          return (
            <ModuleItem
              key={key}
              disabled={surveyIsDirty}
              expanded={expanded}
              module={module}
              pathname={pathname}
              popupMenuId={popupMenuId}
              popupMenuOpen={key === popupMenuModuleKey}
              surveyInfo={surveyInfo}
              onPopupMenuClose={closePopupMenu}
              onPopupMenuOpen={openPopupMenu}
            />
          )
        })}
      </List>

      {popupMenu && popupMenuModule && (
        <PopupMenu
          anchorEl={popupMenu.anchorEl}
          autoFocus={popupMenu.autoFocus}
          id={popupMenuId}
          module={popupMenuModule}
          pathname={pathname}
          onClose={closePopupMenu}
          onMouseEnter={cancelClose}
        />
      )}
    </nav>
  )
}

export default Modules
