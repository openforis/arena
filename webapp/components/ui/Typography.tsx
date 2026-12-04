import MuiTypography, { type TypographyProps as MuiTypographyProps } from '@mui/material/Typography'
import type { ElementType } from 'react'

export type TypographyProps = MuiTypographyProps & { component?: ElementType }

/**
 * Text with the typography of the theme.
 */
export const Typography = (props: TypographyProps) => <MuiTypography {...props} />
