import './MetaItemEditorHeader.scss'

import React, { ReactNode } from 'react'
import classNames from 'classnames'

type MetaItemEditorHeaderProps = {
  // optional content shown below the fields (e.g. editing panels)
  children?: ReactNode
  className?: string
  // fields of the item (name, description), on the left
  fields: ReactNode
  // actions on the files of the whole item (import, templates, export), on the right
  fileActions?: ReactNode
}

/**
 * Header of the category and taxonomy editors: fields on the left, file actions on the right.
 */
export const MetaItemEditorHeader = (props: MetaItemEditorHeaderProps): React.ReactElement => {
  const { children, className, fields, fileActions } = props

  return (
    <div className={classNames('meta-item-editor-header', className)}>
      <div className="meta-item-editor-header__content">
        <div className="meta-item-editor-header__fields">{fields}</div>
        {fileActions && <div className="meta-item-editor-header__file-actions">{fileActions}</div>}
      </div>
      {children}
    </div>
  )
}
