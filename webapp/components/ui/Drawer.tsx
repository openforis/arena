import MuiDrawer, { type DrawerProps as MuiDrawerProps } from '@mui/material/Drawer'

export type DrawerProps = MuiDrawerProps

/**
 * Side panel: always visible (`variant="permanent"`) or opened over the page (`variant="temporary"`).
 */
export const Drawer = (props: DrawerProps) => <MuiDrawer {...props} />
