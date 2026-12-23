import { useCallback, useState } from 'react'

import type { ArenaAnyNodeDef } from '@openforis/arena-core'

import * as NodeDef from '@core/survey/nodeDef'
import * as Record from '@core/record/record'
import { Button } from '@webapp/components'
import { ButtonCancel } from '@webapp/components/buttons'
import { Modal, ModalBody, ModalFooter } from '@webapp/components/Modal'
import { Typography } from '@webapp/components/ui'
import { useAppDispatch } from '@webapp/store'
import { useI18n } from '@webapp/store/system'
import { LoaderActions } from '@webapp/store/ui'
import { RecordActions, useRecord } from '@webapp/store/ui/record'
import { TestId } from '@webapp/utils/testId'

type TableDeleteSelectedDialogProps = {
  nodeDef: ArenaAnyNodeDef
  nodeUuids: string[]
  onClose: () => void
  onDeleted: () => void
  recordUuid: string
}

const TableDeleteSelectedDialog = (props: TableDeleteSelectedDialogProps) => {
  const { nodeDef, nodeUuids, onClose, onDeleted, recordUuid } = props

  const dispatch = useAppDispatch()
  const i18n = useI18n()
  const record = useRecord()
  const [deleting, setDeleting] = useState(false)

  const onConfirm = useCallback(async () => {
    if (!record || nodeUuids.length === 0) return

    setDeleting(true)
    dispatch(LoaderActions.showLoader())

    try {
      const result = await dispatch(RecordActions.removeTableNodes(nodeDef, nodeUuids))
      if (result?.confirmationRequired) {
        onClose()
        return
      }
      dispatch(
        RecordActions.checkInRecord({
          draft: Record.isPreview(record),
          noHeader: true,
          pageNodeDefUuid: null,
          pageNodeUuid: null,
          recordUuid,
        })
      )
      onDeleted()
      onClose()
    } finally {
      dispatch(LoaderActions.hideLoader())
      setDeleting(false)
    }
  }, [dispatch, nodeDef, nodeUuids, onClose, onDeleted, record, recordUuid])

  return (
    <Modal
      className="modal--centered"
      onClose={onClose}
      showCloseButton
      title="surveyForm:tableDeleteSelectedDialogTitle"
    >
      <ModalBody>
        <Typography variant="body1">
          {i18n.t('surveyForm:tableDeleteSelectedConfirm', { count: nodeUuids.length })}
        </Typography>
      </ModalBody>
      <ModalFooter>
        <ButtonCancel disabled={deleting} onClick={onClose} />
        <Button
          disabled={deleting}
          label="common.delete"
          onClick={onConfirm}
          testId={TestId.surveyForm.tableDeleteConfirmBtn}
          variant="contained"
        />
      </ModalFooter>
    </Modal>
  )
}

export default TableDeleteSelectedDialog