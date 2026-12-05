import './AppIcon.scss'

import { SvgIconProps } from '@mui/material'
import classNames from 'classnames'

import { TooltipNew } from '../TooltipNew'

import { iconComponents, IconName } from './iconComponents'

// Material glyphs have ~2px of padding in their 24px box: scaled up, an icon of size N looks as big as text of size N
const visualScale = 1.15

export type AppIconProps = Omit<SvgIconProps, 'fontSize' | 'titleAccess'> & {
  name: IconName
  /** Size in px, as the text next to it; inline so it wins over the MUI button start/end icon size. */
  size?: number
  /** Text shown in a tooltip (line breaks kept) and used as accessible label. */
  title?: string
}

/**
 * Renders an icon by name (currently a Material icon, SVG).
 */
export const AppIcon = (props: AppIconProps) => {
  const { className, name, size = 16, style, title, ...otherProps } = props
  const Component = iconComponents[name]
  const icon = (
    <Component
      aria-hidden={title ? undefined : true}
      aria-label={title}
      role={title ? 'img' : undefined}
      {...otherProps}
      className={classNames('app-icon', `app-icon--${name}`, className)}
      style={{ fontSize: Math.round(size * visualScale), verticalAlign: 'middle', ...style }}
    />
  )
  if (!title) return icon
  // title rendered as it is: not an i18n key
  return <TooltipNew renderTitle={() => <span className="app-icon__tooltip">{title}</span>}>{icon}</TooltipNew>
}
