import MuiMenu, { type MenuProps as MuiMenuProps } from '@mui/material/Menu'
import MuiMenuItem, { type MenuItemProps as MuiMenuItemProps } from '@mui/material/MenuItem'
import MuiMenuList, { type MenuListProps as MuiMenuListProps } from '@mui/material/MenuList'

export type MenuProps = MuiMenuProps
export type MenuItemProps = MuiMenuItemProps & { [key: string]: unknown }
export type MenuListProps = MuiMenuListProps

/**
 * Popup menu anchored to `anchorEl`.
 */
export const Menu = (props: MenuProps) => <MuiMenu {...props} />

/**
 * Item of a `Menu` or `MenuList` (it can render as a link with `component` and `to` / `href`).
 */
export const MenuItem = (props: MenuItemProps) => <MuiMenuItem {...props} />

/**
 * List of menu items with keyboard navigation, without its own popup (e.g. inside a `Popper`).
 */
export const MenuList = (props: MenuListProps) => <MuiMenuList {...props} />
