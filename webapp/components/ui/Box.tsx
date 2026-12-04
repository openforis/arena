import MuiBox, { type BoxProps as MuiBoxProps } from '@mui/material/Box'
import type { ElementType } from 'react'

export type BoxProps = MuiBoxProps & { component?: ElementType; [key: string]: unknown }

/**
 * Generic layout container (a `div` unless `component` says otherwise), styled with `sx`.
 */
export const Box = (props: BoxProps) => <MuiBox {...props} />
