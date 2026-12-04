import MuiClickAwayListener, {
  type ClickAwayListenerProps as MuiClickAwayListenerProps,
} from '@mui/material/ClickAwayListener'
import MuiPopover, { type PopoverProps as MuiPopoverProps } from '@mui/material/Popover'
import MuiPopper, { type PopperProps as MuiPopperProps } from '@mui/material/Popper'

export type ClickAwayListenerProps = MuiClickAwayListenerProps
export type PopoverProps = MuiPopoverProps
export type PopperProps = MuiPopperProps

/**
 * Floating element positioned next to `anchorEl`, without backdrop (the page stays interactive).
 */
export const Popper = (props: PopperProps) => <MuiPopper {...props} />

/**
 * Floating surface anchored to `anchorEl`, closed by a click outside it or Escape (`onClose`).
 */
export const Popover = (props: PopoverProps) => <MuiPopover {...props} />

/**
 * Calls `onClickAway` on a click outside its (single) child.
 */
export const ClickAwayListener = (props: ClickAwayListenerProps) => <MuiClickAwayListener {...props} />
