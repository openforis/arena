import MuiTooltip, { type TooltipProps as MuiTooltipProps } from '@mui/material/Tooltip'

export type TooltipBaseProps = MuiTooltipProps

/**
 * Plain tooltip showing `title` as it is (see `TooltipNew` for i18n keys and markdown).
 * Its child must be able to hold a ref (a DOM element or a component forwarding it).
 */
export const TooltipBase = (props: TooltipBaseProps) => <MuiTooltip {...props} />
