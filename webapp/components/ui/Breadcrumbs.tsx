import MuiBreadcrumbs, { type BreadcrumbsProps as MuiBreadcrumbsProps } from '@mui/material/Breadcrumbs'

export type BreadcrumbsProps = MuiBreadcrumbsProps

/**
 * Breadcrumb trail: its children separated, the middle ones collapsed beyond `maxItems`.
 */
export const Breadcrumbs = (props: BreadcrumbsProps) => <MuiBreadcrumbs {...props} />
