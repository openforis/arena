import './MetaItemCreateDialog.scss'

import React, { useCallback, useMemo, useState } from 'react'

import type { ArenaUuid } from '@openforis/arena-core'

import * as StringUtils from '@core/stringUtils'
import { validateMetaItemName } from '@core/survey/metaItemNameValidator'
import { Button, ButtonCancel } from '@webapp/components/buttons'
import { FormItem, Input } from '@webapp/components/form/Input'
import { Modal, ModalBody, ModalFooter } from '@webapp/components/Modal'
import { useI18n } from '@webapp/store/system'
import { TestId } from '@webapp/utils/testId'

import { metaItemConfigByType, MetaItemType } from './metaItemTypes'
import { useIsMetaItemNameDuplicate } from './useIsMetaItemNameDuplicate'

type MetaItemCreateDialogProps = {
  metaItemType: MetaItemType
  // existing items, when not in the survey (e.g. chains)
  items?: { uuid?: ArenaUuid }[] | null
  // optional i18n key of a message shown above the name field
  messageKey?: string
  onClose: () => void
  onConfirm: (params: { name: string }) => Promise<void>
}

/**
 * Asks for the name of a new category, taxonomy or chain, checking it is valid and not used yet, before creating it.
 */
export const MetaItemCreateDialog = (props: MetaItemCreateDialogProps): React.ReactElement => {
  const { metaItemType, items, messageKey, onClose, onConfirm } = props

  const { createDialogTitle, nameLabel, duplicateErrorKey } = metaItemConfigByType[metaItemType]

  const i18n = useI18n()
  const [name, setName] = useState('')
  const [touched, setTouched] = useState(false)
  const [creating, setCreating] = useState(false)

  const nameDuplicate = useIsMetaItemNameDuplicate({ metaItemType, name, items })

  const nameError = useMemo(
    () => validateMetaItemName({ name, nameDuplicate, duplicateErrorKey }),
    [duplicateErrorKey, name, nameDuplicate]
  )
  // errors shown only once the user started typing (not "name required" when the dialog opens)
  const nameErrorVisible = touched && !!nameError

  const onNameChange = useCallback((value: string) => {
    setName(StringUtils.normalizeName(value))
    setTouched(true)
  }, [])

  const onConfirmClick = useCallback(async () => {
    setCreating(true)
    try {
      await onConfirm({ name })
    } catch {
      // the error is notified by the axios errors middleware: keep the dialog open to change the name
      setCreating(false)
    }
  }, [name, onConfirm])

  return (
    <Modal className="meta-item-create-dialog" onClose={onClose} showCloseButton title={createDialogTitle}>
      <ModalBody>
        {messageKey && <p className="meta-item-create-dialog__message">{i18n.t(messageKey)}</p>}
        <FormItem label={nameLabel}>
          <Input autoFocus id={TestId.metaItemCreateDialog.name} onChange={onNameChange} value={name} />
        </FormItem>
        {/* shown as text (not as the input tooltip, which would cover the buttons) */}
        <div className="meta-item-create-dialog__error" data-testid={TestId.metaItemCreateDialog.error}>
          {nameErrorVisible && nameError ? i18n.t(nameError.key, nameError.params) : null}
        </div>
      </ModalBody>

      <ModalFooter>
        <ButtonCancel className="modal-footer__item" onClick={onClose} />
        <Button
          className="modal-footer__item"
          disabled={!!nameError || creating}
          label="common.add"
          onClick={onConfirmClick}
          testId={TestId.metaItemCreateDialog.addBtn}
        />
      </ModalFooter>
    </Modal>
  )
}
