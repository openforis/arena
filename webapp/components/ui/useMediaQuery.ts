import { useMediaQuery as useMuiMediaQuery } from '@mui/material'
import type { Theme } from '@mui/material/styles'

export type Breakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

/**
 * Whether the screen is narrower than the given breakpoint of the theme.
 */
export const useIsScreenSmallerThan = (breakpoint: Breakpoint): boolean =>
  useMuiMediaQuery((theme: Theme) => theme.breakpoints.down(breakpoint), { noSsr: true })
