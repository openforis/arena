import { useState } from 'react'

import { ButtonIconAdd, ButtonIconDelete } from '@webapp/components/buttons'
import { Input } from '@webapp/components/form/Input'
import { TooltipNew } from '@webapp/components/TooltipNew'

import { newVernacularNameFormItem, VernacularNameFormItem } from './taxonEditorForm'

type VernacularNamesEditorProps = {
  items: VernacularNameFormItem[]
  onChange: (items: VernacularNameFormItem[]) => void
  readOnly?: boolean
}

/**
 * Edits the vernacular names of a taxon in one language: one input per name.
 */
export const VernacularNamesEditor = (props: VernacularNamesEditorProps) => {
  const { items, onChange, readOnly = false } = props

  // the input of the name just added gets the focus
  const [addedKey, setAddedKey] = useState<string | null>(null)

  const onNameChange = (key: string) => (name: string) =>
    onChange(items.map((item) => (item.key === key ? { ...item, name } : item)))

  const onDelete = (key: string) => () => onChange(items.filter((item) => item.key !== key))

  const onAdd = () => {
    const item = newVernacularNameFormItem()
    setAddedKey(item.key)
    onChange([...items, item])
  }

  return (
    <div className="taxon-editor__vernacular-names-list">
      {items.map((item) => (
        <div key={item.key} className="taxon-editor__vernacular-name">
          <Input
            autoFocus={item.key === addedKey}
            onChange={onNameChange(item.key)}
            readOnly={readOnly}
            value={item.name}
          />
          {!readOnly && item.published && (
            // disabled buttons get no mouse events: the tooltip is on a wrapper
            <TooltipNew title="taxonomy.edit.taxonEditor.vernacularNamePublished">
              <span className="taxon-editor__vernacular-name-delete-disabled">
                <ButtonIconDelete disabled />
              </span>
            </TooltipNew>
          )}
          {!readOnly && !item.published && (
            <ButtonIconDelete onClick={onDelete(item.key)} title="taxonomy.edit.taxonEditor.deleteVernacularName" />
          )}
        </div>
      ))}
      {!readOnly && (
        <ButtonIconAdd
          className="taxon-editor__vernacular-name-add"
          label="taxonomy.edit.taxonEditor.addVernacularName"
          onClick={onAdd}
          showLabel
          size="small"
        />
      )}
    </div>
  )
}
