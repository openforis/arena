import MuiIconButton, { type IconButtonProps as MuiIconButtonProps } from '@mui/material/IconButton'

export type IconButtonProps = MuiIconButtonProps

/**
 * Round button showing only an icon (its children); give it an `aria-label`.
 */
export const IconButton = (props: IconButtonProps) => <MuiIconButton {...props} />
