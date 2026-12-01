import './MetaItemEditorHeader.scss'

import React, { ReactNode, useLayoutEffect, useRef, useState } from 'react'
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

  const fieldsRef = useRef<HTMLDivElement>(null)
  const actionsRef = useRef<HTMLDivElement>(null)
  // true when the actions don't fit next to the fields and go below them: then their rows are centered
  const [actionsWrapped, setActionsWrapped] = useState(false)

  useLayoutEffect(() => {
    const fieldsEl = fieldsRef.current
    const actionsEl = actionsRef.current
    if (!fieldsEl || !actionsEl) return undefined
    const update = () => setActionsWrapped(actionsEl.offsetTop >= fieldsEl.offsetTop + fieldsEl.offsetHeight)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(fieldsEl.parentElement ?? fieldsEl)
    return () => observer.disconnect()
  }, [])

  return (
    <div className={classNames('meta-item-editor-header', className)}>
      <div className="meta-item-editor-header__content">
        <div className="meta-item-editor-header__fields" ref={fieldsRef}>
          {fields}
        </div>
        <div className={classNames('meta-item-editor-header__actions', { wrapped: actionsWrapped })} ref={actionsRef}>
          {fileActions && <div className="meta-item-editor-header__actions-row">{fileActions}</div>}
          {editActions && <div className="meta-item-editor-header__actions-row">{editActions}</div>}
          {info && <div className="meta-item-editor-header__actions-row">{info}</div>}
        </div>
      </div>
      {children}
    </div>
  )
}
