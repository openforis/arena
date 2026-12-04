import { type KeyboardEvent, useId } from 'react'

import { ClickAwayListener, MenuItem, MenuList, Paper, Popper } from '@webapp/components/ui'
import { useI18n } from '@webapp/store/system'
import { TestId } from '@webapp/utils/testId'
import { getModuleLinkProps } from '../ModuleLink/moduleLinkProps'
import * as SideBarModule from '../utils'

type PopupMenuProps = {
  anchorEl: HTMLElement
  autoFocus: boolean
  id: string
  module: Record<string, any>
  pathname: string
  onClose: (params?: { immediate?: boolean }) => void
  onMouseEnter: () => void
}

/**
 * Menu with the child modules of a root module, next to its icon in the collapsed sidebar.
 */
const PopupMenu = (props: PopupMenuProps) => {
  const { anchorEl, autoFocus, id, module, onClose, onMouseEnter, pathname } = props

  const i18n = useI18n()
  const labelId = useId()

  const closeAndFocusAnchor = () => {
    onClose({ immediate: true })
    anchorEl.querySelector<HTMLElement>('[role="button"], button')?.focus()
  }

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape' || event.key === 'Tab') {
      event.preventDefault()
      closeAndFocusAnchor()
    }
  }

  return (
    <Popper
      anchorEl={anchorEl}
      className="sidebar__popup-menu-popper"
      open
      placement="right-start"
      onMouseEnter={onMouseEnter}
      onMouseLeave={() => onClose()}
    >
      <ClickAwayListener
        onClickAway={(event) => {
          // a click on the module icon (re)opens the menu
          if (!anchorEl.contains(event.target as Node)) onClose({ immediate: true })
        }}
      >
        <Paper className="sidebar__popup-menu" elevation={4}>
          <div className="sidebar__popup-menu-header" id={labelId}>
            {i18n.t(`appModules.${SideBarModule.getKey(module)}`)}
          </div>
          <MenuList aria-labelledby={labelId} autoFocusItem={autoFocus} id={id} onKeyDown={onKeyDown}>
            {SideBarModule.getChildren(module).map((childModule) => {
              const key = SideBarModule.getKey(childModule)
              const active = SideBarModule.isActive(pathname)(childModule)
              const linkProps = getModuleLinkProps({ module: childModule, active })
              return (
                <MenuItem
                  key={key}
                  {...linkProps}
                  className="sidebar__module-child-btn"
                  data-testid={TestId.sidebar.moduleBtn(key)}
                  selected={active}
                  onClick={(event) => {
                    linkProps.onClick?.(event)
                    onClose({ immediate: true })
                  }}
                >
                  {i18n.t(`appModules.${key}`)}
                </MenuItem>
              )
            })}
          </MenuList>
        </Paper>
      </ClickAwayListener>
    </Popper>
  )
}

export default PopupMenu
