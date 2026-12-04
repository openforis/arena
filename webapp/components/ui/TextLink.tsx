import MuiLink, { type LinkProps as MuiLinkProps } from '@mui/material/Link'
import type { ElementType } from 'react'

export type TextLinkProps = MuiLinkProps & { component?: ElementType; to?: string }

/**
 * Link styled as text (e.g. with `component` a router link and `to`); see `Link` for external links.
 */
export const TextLink = (props: TextLinkProps) => <MuiLink {...props} />
