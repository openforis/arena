import MuiList, { type ListProps as MuiListProps } from '@mui/material/List'
import MuiListItem, { type ListItemProps as MuiListItemProps } from '@mui/material/ListItem'
import MuiListItemButton, { type ListItemButtonProps as MuiListItemButtonProps } from '@mui/material/ListItemButton'
import MuiListItemIcon, { type ListItemIconProps as MuiListItemIconProps } from '@mui/material/ListItemIcon'
import MuiListItemText, { type ListItemTextProps as MuiListItemTextProps } from '@mui/material/ListItemText'
import MuiListSubheader, { type ListSubheaderProps as MuiListSubheaderProps } from '@mui/material/ListSubheader'

export type ListProps = MuiListProps
export type ListItemProps = MuiListItemProps
export type ListItemButtonProps = MuiListItemButtonProps & { [key: string]: unknown }
export type ListItemIconProps = MuiListItemIconProps
export type ListItemTextProps = MuiListItemTextProps
export type ListSubheaderProps = MuiListSubheaderProps

/**
 * List of items (`ul`).
 */
export const List = (props: ListProps) => <MuiList {...props} />

/**
 * Item of a `List`.
 */
export const ListItem = (props: ListItemProps) => <MuiListItem {...props} />

/**
 * Clickable list item (it can render as a link with `component` and `to` / `href`).
 */
export const ListItemButton = (props: ListItemButtonProps) => <MuiListItemButton {...props} />

/**
 * Icon at the start of a list item.
 */
export const ListItemIcon = (props: ListItemIconProps) => <MuiListItemIcon {...props} />

/**
 * Text (primary and secondary) of a list item.
 */
export const ListItemText = (props: ListItemTextProps) => <MuiListItemText {...props} />

/**
 * Header of a group of list (or menu) items.
 */
export const ListSubheader = (props: ListSubheaderProps) => <MuiListSubheader {...props} />
