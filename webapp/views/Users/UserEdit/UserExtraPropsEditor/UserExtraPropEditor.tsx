import { useCallback, useEffect, useMemo, useState } from 'react'

import type { ArenaUuid, ArenaValidation } from '@openforis/arena-core'

import * as StringUtils from '@core/stringUtils'
import * as Validation from '@core/validation/validation'
import * as Validator from '@core/validation/validator'
import { FormItem, Input } from '@webapp/components/form/Input'
import { useConfirmAsync } from '@webapp/components/hooks'
import { ItemEditButtonBar } from '@webapp/components/ItemEditButtonBar'

export type UserExtraPropItem = {
  uuid: ArenaUuid
  name: string
  value: string
  newItem?: boolean
}

type EditorState = Omit<UserExtraPropItem, 'newItem'> & {
  editing: boolean
  validation?: ArenaValidation
}

const validateExtraProp = (extraProp: UserExtraPropItem, items: UserExtraPropItem[]) =>
  Validator.validate(extraProp, {
    name: [
      Validator.validateRequired(Validation.messageKeys.extraPropEdit.nameRequired),
      Validator.validateName(Validation.messageKeys.extraPropEdit.nameInvalid),
      (_, item) => {
        const { name, uuid } = item as UserExtraPropItem
        if (StringUtils.isBlank(name)) return null
        const isDuplicate = items.some((extraProp) => extraProp.name === name && extraProp.uuid !== uuid)

        return isDuplicate ? { key: Validation.messageKeys.nameDuplicate } : null
      },
    ],
    value: [Validator.validateRequired(Validation.messageKeys.extraPropEdit.valueRequired)],
  })

type UserExtraPropEditorProps = {
  editingItems?: boolean
  items: UserExtraPropItem[]
  index: number
  name?: string
  newItem?: boolean
  onDelete: (...args: any[]) => any
  onEditChange: (...args: any[]) => any
  onSave: (...args: any[]) => any
  readOnly?: boolean
  uuid?: ArenaUuid
  value?: string
}

export const UserExtraPropEditor = (props: UserExtraPropEditorProps) => {
  const {
    editingItems,
    items,
    index,
    name: nameProp,
    newItem = false,
    onDelete: onDeleteProp,
    onEditChange,
    onSave: onSaveProp,
    readOnly = false,
    uuid,
    value: valueProp,
  } = props

  const confirm = useConfirmAsync()

  const initialItem = useMemo(() => ({ name: nameProp, value: valueProp, uuid }), [nameProp, uuid, valueProp])

  const [state, setState] = useState<EditorState>({ ...initialItem, editing: newItem })

  const { editing, name, validation, value } = state

  const editedItem = useMemo(() => ({ name, uuid, value }), [name, uuid, value])
  const dirty = useMemo(() => name !== nameProp || value !== valueProp, [name, nameProp, value, valueProp])

  useEffect(() => {
    if (!editing) return
    void validateExtraProp(editedItem, items).then((val) => {
      setState((statePrev) => ({ ...statePrev, validation: val }))
    })
  }, [editedItem, editing, items])

  const toggleEdit = useCallback(() => {
    setState((statePrev) => ({ ...statePrev, editing: !editing }))
    onEditChange(!editing)
  }, [editing, onEditChange])

  const onEdit = useCallback(() => {
    toggleEdit()
  }, [toggleEdit])

  const onNameChange = useCallback((val) => {
    setState((statePrev) => ({ ...statePrev, name: val }))
  }, [])

  const onValueChange = useCallback((val) => {
    setState((statePrev) => ({ ...statePrev, value: val }))
  }, [])

  const onSave = useCallback(() => {
    toggleEdit()
    onSaveProp({ item: editedItem, index })
  }, [editedItem, index, onSaveProp, toggleEdit])

  const onDelete = useCallback(
    async (showConfirm = true) => {
      if (!showConfirm || (await confirm({ key: 'extraProp.editor.confirmDelete', params: { name } }))) {
        onDeleteProp({ item: editedItem, index })
        if (editing) {
          onEditChange(false)
        }
      }
    },
    [confirm, editedItem, editing, index, name, onDeleteProp, onEditChange]
  )

  const onCancel = useCallback(async () => {
    if (newItem) {
      await onDelete(false)
    } else {
      setState({ ...initialItem, editing: false })
      onEditChange(false)
    }
  }, [initialItem, newItem, onDelete, onEditChange])

  return (
    <div className="extra-prop display-flex">
      <FormItem label="extraProp.name" labelParams={{ position: index + 1 }}>
        <Input
          disabled={!editing}
          onChange={onNameChange}
          textTransformFunction={StringUtils.normalizeName}
          validation={Validation.getFieldValidation('name')(validation)}
          value={name}
        />
      </FormItem>
      <FormItem label="extraProp.value">
        <Input
          disabled={!editing}
          onChange={onValueChange}
          validation={Validation.getFieldValidation('value')(validation)}
          value={value}
        />
      </FormItem>
      <ItemEditButtonBar
        dirty={dirty}
        editing={editing}
        onCancel={onCancel}
        onDelete={editingItems ? undefined : onDelete}
        onEdit={editingItems ? undefined : onEdit}
        onSave={onSave}
        readOnly={readOnly}
        validation={validation}
      />
    </div>
  )
}
