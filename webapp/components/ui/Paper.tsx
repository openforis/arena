import MuiPaper, { type PaperProps as MuiPaperProps } from '@mui/material/Paper'

export type PaperProps = MuiPaperProps

/**
 * Raised surface (with a shadow given by `elevation`).
 */
export const Paper = (props: PaperProps) => <MuiPaper {...props} />
