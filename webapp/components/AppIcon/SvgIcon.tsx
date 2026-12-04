import MuiSvgIcon, { type SvgIconProps as MuiSvgIconProps } from '@mui/material/SvgIcon'

export type SvgIconProps = MuiSvgIconProps

/**
 * Icon drawn with custom SVG paths (its children), sized and colored like `AppIcon`.
 */
export const SvgIcon = (props: SvgIconProps) => <MuiSvgIcon {...props} />
