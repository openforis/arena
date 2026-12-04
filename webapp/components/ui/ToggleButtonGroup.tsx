import MuiToggleButton, { type ToggleButtonProps as MuiToggleButtonProps } from '@mui/material/ToggleButton'
import MuiToggleButtonGroup, {
  type ToggleButtonGroupProps as MuiToggleButtonGroupProps,
} from '@mui/material/ToggleButtonGroup'

export type ToggleButtonProps = MuiToggleButtonProps & { [key: string]: unknown }
export type ToggleButtonGroupProps = MuiToggleButtonGroupProps

/**
 * Group of toggle buttons (one selectable with `exclusive`).
 */
export const ToggleButtonGroup = (props: ToggleButtonGroupProps) => <MuiToggleButtonGroup {...props} />

/**
 * Button of a `ToggleButtonGroup`, selected when the group value is its `value`.
 */
export const ToggleButton = (props: ToggleButtonProps) => <MuiToggleButton {...props} />
