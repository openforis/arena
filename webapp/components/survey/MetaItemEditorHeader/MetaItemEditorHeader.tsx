import './MetaItemEditorHeader.scss'

import React, { ReactNode } from 'react'
import classNames from 'classnames'

type MetaItemEditorHeaderProps = {
  // optional content shown below the fields (e.g. editing panels)
  children?: ReactNode
  className?: string
  // actions editing the item (e.g. extra properties), on the right, in a row below the file actions
  editActions?: ReactNode
  // fields of the item (name, description), on the left
  fields: ReactNode
  // actions on the files of the whole item (import, templates, export), on the right
  fileActions?: ReactNode
  // info about the item (e.g. its type), on the right, below the actions
  info?: ReactNode
}

/**
 * Header of the category and taxonomy editors: fields on the left, file and edit actions on the right.
 */
export const MetaItemEditorHeader = (props: MetaItemEditorHeaderProps): React.ReactElement => {
  const { children, className, editActions, fields, fileActions, info } = props

  return (
    <div className={classNames('meta-item-editor-header', className)}>
      <div className="meta-item-editor-header__content">
        <div className="meta-item-editor-header__fields">{fields}</div>
        <div className="meta-item-editor-header__actions">
          {fileActions && <div className="meta-item-editor-header__actions-row">{fileActions}</div>}
          {editActions && <div className="meta-item-editor-header__actions-row">{editActions}</div>}
          {info && <div className="meta-item-editor-header__actions-row">{info}</div>}
        </div>
      </div>
      {children}
    </div>
  )
}
