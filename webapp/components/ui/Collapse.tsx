import MuiCollapse, { type CollapseProps as MuiCollapseProps } from '@mui/material/Collapse'

export type CollapseProps = MuiCollapseProps

/**
 * Shows / hides its children (prop `in`) with a vertical transition.
 */
export const Collapse = (props: CollapseProps) => <MuiCollapse {...props} />
