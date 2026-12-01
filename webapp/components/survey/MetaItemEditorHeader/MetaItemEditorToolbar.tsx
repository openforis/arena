import './MetaItemEditorHeader.scss'

import React, { ReactNode } from 'react'
import classNames from 'classnames'

type MetaItemEditorToolbarProps = {
  children?: ReactNode
  className?: string
}

/**
 * Toolbar below the header of the category and taxonomy editors, with the actions editing the item.
 */
export const MetaItemEditorToolbar = (props: MetaItemEditorToolbarProps): React.ReactElement => {
  const { children, className } = props
  return <div className={classNames('meta-item-editor-toolbar', className)}>{children}</div>
}
