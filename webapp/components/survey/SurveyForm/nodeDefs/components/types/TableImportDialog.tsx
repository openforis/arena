import { useCallback, useMemo, useState } from 'react'

import { UUIDs } from '@openforis/arena-core'

import type { ArenaAnyNodeDef } from '@openforis/arena-core'

import * as JobSerialized from '@common/job/jobSerialized'
import * as NodeDef from '@core/survey/nodeDef'
import * as Record from '@core/record/record'
import { Button, Dropzone } from '@webapp/components'
import { ButtonCancel } from '@webapp/components/buttons'
import { Modal, ModalBody, ModalFooter } from '@webapp/components/Modal'
import { Typography } from '@webapp/components/ui'
import * as API from '@webapp/service/api'
import { useAppDispatch } from '@webapp/store'
import { useSurveyCycleKey, useSurveyId } from '@webapp/store/survey'
import { ImportStartButton } from '@webapp/views/Data/DataImport/ImportStartButton'
import { useI18n } from '@webapp/store/system'
import { RecordActions, useRecord } from '@webapp/store/ui/record'
import { FileUtils } from '@webapp/utils/fileUtils'
import { TestId } from '@webapp/utils/testId'

const fileMaxSizeMB = 20

type DryRunCounts = {
  addCount: number
  errorCount: number
  skipCount: number
  updateCount: number
}

const getDryRunCounts = (job: Record<string, unknown> | null): DryRunCounts => {
  if (!job) {
    return { addCount: 0, errorCount: 0, skipCount: 0, updateCount: 0 }
  }
  const result = JobSerialized.getResult(job) || {}
  const errorCount = JobSerialized.getErrorsCount(job)
  const addCount = Number(result.entitiesCreated) || 0
  const processed = Number(result.processed) || 0
  const updatedValues = Number(result.updatedValues) || 0
  const remaining = Math.max(0, processed - errorCount - addCount)
  const updateCount = updatedValues > 0 ? remaining : 0
  const skipCount = Math.max(0, remaining - updateCount)
  return { addCount, errorCount, skipCount, updateCount }
}

type TableImportDialogProps = {
  nodeDef: ArenaAnyNodeDef
  onClose: () => void
  parentNodeUuid: string
  recordUuid: string
  tableLabel: string
}

const TableImportDialog = (props: TableImportDialogProps) => {
  const { nodeDef, onClose, parentNodeUuid, recordUuid, tableLabel } = props

  const dispatch = useAppDispatch()
  const i18n = useI18n()
  const surveyId = useSurveyId()
  const cycle = useSurveyCycleKey()
  const record = useRecord()

  const [file, setFile] = useState<File | null>(null)
  const [fileFormat, setFileFormat] = useState<string | null>(null)
  const [fileId, setFileId] = useState<string | null>(null)
  const [dryRunJob, setDryRunJob] = useState<Record<string, unknown> | null>(null)

  const fileAccept = useMemo(
    () => ({ ...FileUtils.acceptByExtension.csv, ...FileUtils.acceptByExtension.xlsx }),
    []
  )

  const onFilesDrop = useCallback((files: File[]) => {
    const droppedFile = files[0]
    const format = FileUtils.determineFileFormatFromFileName(droppedFile.name)
    setFile(droppedFile)
    setFileFormat(format)
    setFileId(UUIDs.v4())
    setDryRunJob(null)
  }, [])

  const importParams = useMemo(
    () => ({
      surveyId,
      cycle,
      nodeDefUuid: NodeDef.getUuid(nodeDef),
      file,
      fileId,
      fileFormat,
      insertNewRecords: false,
      insertMissingNodes: true,
      recordUuid,
      parentNodeUuid,
    }),
    [cycle, file, fileFormat, fileId, nodeDef, parentNodeUuid, recordUuid, surveyId]
  )

  const reloadRecord = useCallback(() => {
    if (!record) return
    dispatch(
      RecordActions.checkInRecord({
        draft: Record.isPreview(record),
        noHeader: true,
        pageNodeDefUuid: null,
        pageNodeUuid: null,
        recordUuid: Record.getUuid(record),
      })
    )
  }, [dispatch, record])

  const onDryRunComplete = useCallback((job: Record<string, unknown>) => {
    setDryRunJob(job)
  }, [])

  const onImportComplete = useCallback(
    (job: Record<string, unknown>) => {
      if (JobSerialized.isSucceeded(job) && !JobSerialized.getResult(job).dryRun) {
        reloadRecord()
        onClose()
      }
    },
    [onClose, reloadRecord]
  )

  const { addCount, errorCount, skipCount, updateCount } = getDryRunCounts(dryRunJob)
  const confirmEnabled = Boolean(file) && Boolean(dryRunJob) && errorCount === 0

  return (
    <Modal className="modal--centered" onClose={onClose} showCloseButton title="surveyForm:tableImportDialogTitle">
      <ModalBody>
        <Typography variant="body2">
          {i18n.t('surveyForm:tableImportDestination', { tableLabel })}
        </Typography>
        <Dropzone
          accept={fileAccept}
          droppedFiles={file ? [file] : []}
          maxSize={fileMaxSizeMB}
          onDrop={onFilesDrop}
        />
        {dryRunJob && (
          <ul className="survey-form__table-import-dry-run-report">
            <li>{i18n.t('surveyForm:tableImportDryRunAdd', { count: addCount })}</li>
            <li>{i18n.t('surveyForm:tableImportDryRunUpdate', { count: updateCount })}</li>
            <li>{i18n.t('surveyForm:tableImportDryRunSkip', { count: skipCount })}</li>
            <li>{i18n.t('surveyForm:tableImportDryRunErrors', { count: errorCount })}</li>
          </ul>
        )}
        <ImportStartButton
          className="btn-secondary"
          disabled={!file}
          label="surveyForm:tableImportValidate"
          onUploadComplete={onDryRunComplete}
          startFunction={API.startDataImportFromCsvJob}
          startFunctionParams={{ ...importParams, dryRun: true }}
        />
      </ModalBody>
      <ModalFooter>
        <ButtonCancel onClick={onClose} />
        <ImportStartButton
          className="btn-primary"
          disabled={!confirmEnabled}
          label="surveyForm:tableImportConfirm"
          onUploadComplete={onImportComplete}
          startFunction={API.startDataImportFromCsvJob}
          startFunctionParams={{ ...importParams, dryRun: false }}
          testId={TestId.surveyForm.tableImportConfirmBtn}
        />
      </ModalFooter>
    </Modal>
  )
}

export default TableImportDialog