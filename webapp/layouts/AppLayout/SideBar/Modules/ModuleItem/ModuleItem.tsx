import classNames from 'classnames'

import * as A from '@core/arena'
import { AppIcon } from '@webapp/components/AppIcon'
import { List, ListItem, ListItemButton, ListItemIcon, ListItemText, TooltipBase } from '@webapp/components/ui'
import { useI18n } from '@webapp/store/system'
import { TestId } from '@webapp/utils/testId'
import ModuleLink from '../ModuleLink'
import type { PopupMenuOpenParams } from '../usePopupMenu'
import * as SideBarModule from '../utils'

type ModuleItemProps = {
  disabled?: boolean
  expanded: boolean
  module: Record<string, any>
  pathname: string
  popupMenuId?: string
  popupMenuOpen?: boolean
  surveyInfo?: Record<string, any>
  onPopupMenuOpen?: (params: PopupMenuOpenParams) => void
  onPopupMenuClose?: (params?: { immediate?: boolean }) => void
}

type ItemProps = Omit<ModuleItemProps, 'disabled' | 'surveyInfo'> & { disabled: boolean; label: string }

const isSurveyMissing = (surveyInfo: Record<string, any> | undefined) => A.isEmpty(surveyInfo) || A.isNil(surveyInfo)

// module without children (e.g. Home, Dashboard): a link, with its label in a tooltip when collapsed
const LeafItem = (props: ItemProps) => {
  const { disabled, expanded, label, module, onPopupMenuClose, pathname } = props
  return (
    <TooltipBase title={expanded ? '' : label} placement="right">
      <ListItem
        className="sidebar__module"
        data-testid={TestId.sidebar.module(SideBarModule.getKey(module))}
        disablePadding
        onMouseEnter={expanded ? undefined : () => onPopupMenuClose?.({ immediate: true })}
      >
        <ModuleLink disabled={disabled} module={module} pathname={pathname} showLabel={expanded} />
      </ListItem>
    </TooltipBase>
  )
}

// expanded sidebar: section header followed by the links to the child modules
const SectionItem = (props: ItemProps) => {
  const { disabled, label, module, pathname } = props
  const active = SideBarModule.isActive(pathname)(module)
  return (
    <ListItem
      className={classNames('sidebar__module', 'sidebar__section', { active, disabled })}
      data-testid={TestId.sidebar.module(SideBarModule.getKey(module))}
      disablePadding
    >
      <div className="sidebar__section-header">
        <ListItemIcon>
          <AppIcon name={SideBarModule.getIcon(module)} size={20} />
        </ListItemIcon>
        <ListItemText primary={label} />
      </div>
      <List disablePadding>
        {SideBarModule.getChildren(module).map((childModule) => (
          <ListItem key={SideBarModule.getKey(childModule)} disablePadding>
            <ModuleLink disabled={disabled} module={childModule} pathname={pathname} showLabel />
          </ListItem>
        ))}
      </List>
    </ListItem>
  )
}

// collapsed sidebar: icon opening the child modules in a popup menu (on hover, click or keyboard)
const RailItem = (props: ItemProps) => {
  const { disabled, label, module, onPopupMenuClose, onPopupMenuOpen, pathname, popupMenuId, popupMenuOpen } = props
  const active = SideBarModule.isActive(pathname)(module)

  const openPopupMenu = (anchorEl: HTMLElement | null, autoFocus: boolean) => {
    if (disabled || !anchorEl) return
    onPopupMenuOpen?.({ module, anchorEl, autoFocus })
  }

  return (
    <ListItem
      className="sidebar__module"
      data-testid={TestId.sidebar.module(SideBarModule.getKey(module))}
      disablePadding
      onMouseEnter={(event) => openPopupMenu(event.currentTarget, false)}
      onMouseLeave={() => onPopupMenuClose?.()}
    >
      <ListItemButton
        aria-controls={popupMenuOpen ? popupMenuId : undefined}
        aria-expanded={popupMenuOpen}
        aria-haspopup="menu"
        aria-label={label}
        className={classNames('sidebar__module-btn', { 'popup-menu-opened': popupMenuOpen })}
        disabled={disabled}
        selected={active}
        // keyboard activation (no pointer: detail = 0) moves the focus into the popup menu
        onClick={(event) => openPopupMenu(event.currentTarget.closest('li'), event.detail === 0)}
      >
        <ListItemIcon>
          <AppIcon name={SideBarModule.getIcon(module)} size={20} />
        </ListItemIcon>
      </ListItemButton>
    </ListItem>
  )
}

/**
 * Root module in the sidebar.
 */
const ModuleItem = (props: ModuleItemProps) => {
  const { disabled: disabledProp = false, expanded, module, surveyInfo, ...otherProps } = props

  const i18n = useI18n()
  const label = i18n.t(`appModules.${SideBarModule.getKey(module)}`)
  // all modules except home, help and system admin require a survey
  const disabled = disabledProp || (SideBarModule.isSurveySelectionRequired(module) && isSurveyMissing(surveyInfo))
  const itemProps = { ...otherProps, disabled, expanded, label, module }

  if (SideBarModule.getChildren(module).length === 0) return <LeafItem {...itemProps} />
  if (expanded) return <SectionItem {...itemProps} />
  return <RailItem {...itemProps} />
}

export default ModuleItem
