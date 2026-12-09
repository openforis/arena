import { AppIcon } from '@webapp/components/AppIcon'
import { ListItemButton, ListItemIcon, ListItemText } from '@webapp/components/ui'
import { useI18n } from '@webapp/store/system'
import { TestId } from '@webapp/utils/testId'
import * as SideBarModule from '../utils'

import { getModuleLinkProps } from './moduleLinkProps'

type ModuleLinkProps = {
  module: Record<string, any>
  pathname: string
  showLabel?: boolean
  disabled?: boolean
}

/**
 * Sidebar link to a module (root modules with an icon, child modules indented).
 */
const ModuleLink = (props: ModuleLinkProps) => {
  const { disabled = false, module, pathname, showLabel = false } = props

  const i18n = useI18n()

  const key = SideBarModule.getKey(module)
  const icon = SideBarModule.getIcon(module)
  const root = SideBarModule.isRoot(module)
  const active = SideBarModule.isActive(pathname)(module)
  const label = i18n.t(`appModules.${key}`)

  return (
    <ListItemButton
      {...getModuleLinkProps({ module, active })}
      aria-label={showLabel ? undefined : label}
      className={root ? 'sidebar__module-btn' : 'sidebar__module-child-btn'}
      data-testid={TestId.sidebar.moduleBtn(key)}
      disabled={disabled}
      selected={active}
    >
      {icon && (
        <ListItemIcon>
          <AppIcon name={icon} size={20} />
        </ListItemIcon>
      )}
      {showLabel && <ListItemText primary={label} />}
    </ListItemButton>
  )
}

export default ModuleLink
