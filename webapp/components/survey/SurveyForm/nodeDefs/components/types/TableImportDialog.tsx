import { useCallback, useMemo, useState } from 'react'
import classNames from 'classnames'

import { type ArenaAnyNodeDef, type ArenaUuid, UUIDs } from '@openforis/arena-core'

import * as JobSerialized from '@common/job/jobSerialized'
import { NodeValueFormatter } from '@core/record/nodeValueFormatter'
import * as Record from '@core/record/record'
import * as NodeDef from '@core/survey/nodeDef'
import { Dropzone } from '@webapp/components'
import { ButtonCancel } from '@webapp/components/buttons'
import { Modal, ModalBody, ModalFooter } from '@webapp/components/Modal'
import { Typography } from '@webapp/components/ui'
import JobErrors from '@webapp/layouts/AppLayout/JobMonitor/JobErrors'
import * as API from '@webapp/service/api'
import { useAppDispatch } from '@webapp/store'
import { JobActions } from '@webapp/store/app'
import { useSurvey, useSurveyCycleKey, useSurveyId, useSurveyPreferredLang } from '@webapp/store/survey'
import { useI18n } from '@webapp/store/system'
import { RecordActions, useRecord } from '@webapp/store/ui/record'
import { FileUtils } from '@webapp/utils/fileUtils'
import { TestId } from '@webapp/utils/testId'
import { ImportStartButton } from '@webapp/views/Data/DataImport/ImportStartButton'

const fileMaxSizeMB = 20

type TableImportDryRunResult = {
  addCount: number
  errorCount: number
  skipCount: number
  updateCount: number
}

const getTableImportDryRunResult = (job: Record<string, unknown> | null): TableImportDryRunResult => {
  if (!job) {
    return { addCount: 0, errorCount: 0, skipCount: 0, updateCount: 0 }
  }
  const result = JobSerialized.getResult(job) || {}
  return {
    addCount: Number(result.addedRows) || 0,
    errorCount: JobSerialized.getErrorsCount(job),
    skipCount: Number(result.skippedRows) || 0,
    updateCount: Number(result.updatedRows) || 0,
  }
}

type TableImportDialogProps = {
  nodeDef: ArenaAnyNodeDef
  onClose: () => void
  parentNodeUuid: ArenaUuid
  recordUuid: ArenaUuid
  tableLabel: string
}

const TableImportDialog = (props: TableImportDialogProps) => {
  const { nodeDef, onClose, parentNodeUuid, recordUuid, tableLabel } = props

  const dispatch = useAppDispatch()
  const i18n = useI18n()
  const surveyId = useSurveyId()
  const survey = useSurvey()
  const cycle = useSurveyCycleKey()
  const lang = useSurveyPreferredLang()
  const record = useRecord()
  const recordPath = record
    ? NodeValueFormatter.getFormattedRecordKeys({ survey, record, lang }).join(', ')
    : recordUuid

  const [file, setFile] = useState<File | null>(null)
  const [fileFormat, setFileFormat] = useState<string | null>(null)
  const [fileId, setFileId] = useState<string | null>(null)
  const [dryRunJob, setDryRunJob] = useState<Record<string, unknown> | null>(null)

  const fileAccept = useMemo(() => ({ ...FileUtils.acceptByExtension.csv, ...FileUtils.acceptByExtension.xlsx }), [])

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

  const onDryRunJobStart = useCallback(
    (job: Record<string, unknown>) => {
      dispatch(
        JobActions.showJobMonitor({
          autoHide: true,
          errorKeyHeaderName: 'dataImportView:errors.rowNum',
          job,
          longRunningMessageKey: `dataImportView:jobs.${JobSerialized.getType(job)}.tooLong`,
          onComplete: (jobCompleted: Record<string, unknown>) => {
            setDryRunJob(jobCompleted)
          },
        })
      )
    },
    [dispatch]
  )

  const onImportJobStart = useCallback(
    (job: Record<string, unknown>) => {
      dispatch(
        JobActions.showJobMonitor({
          autoHide: true,
          errorKeyHeaderName: 'dataImportView:errors.rowNum',
          job,
          longRunningMessageKey: `dataImportView:jobs.${JobSerialized.getType(job)}.tooLong`,
          onComplete: (jobCompleted: Record<string, unknown>) => {
            if (JobSerialized.isSucceeded(jobCompleted) && !JobSerialized.getResult(jobCompleted).dryRun) {
              reloadRecord()
              onClose()
            }
          },
        })
      )
    },
    [dispatch, onClose, reloadRecord]
  )

  const { addCount, errorCount, skipCount, updateCount } = getTableImportDryRunResult(dryRunJob)
  const confirmEnabled = Boolean(file) && Boolean(dryRunJob) && errorCount === 0

  return (
    <Modal
      className={classNames('modal--centered', 'survey-form__table-import-dialog', { 'with-errors': errorCount > 0 })}
      onClose={onClose}
      showCloseButton
      title="surveyForm:tableImportDialogTitle"
    >
      <ModalBody>
        <Typography variant="body2">
          {i18n.t('surveyForm:tableImportDestination', { recordPath, tableLabel })}
        </Typography>
        <Typography variant="body2">{i18n.t('surveyForm:tableImportTemplateHint')}</Typography>
        <Dropzone accept={fileAccept} droppedFiles={file ? [file] : []} maxSize={fileMaxSizeMB} onDrop={onFilesDrop} />
        {dryRunJob && (
          <ul className="survey-form__table-import-dry-run-report">
            <li>{i18n.t('surveyForm:tableImportDryRunAdd', { count: addCount })}</li>
            <li>{i18n.t('surveyForm:tableImportDryRunUpdate', { count: updateCount })}</li>
            <li>{i18n.t('surveyForm:tableImportDryRunSkip', { count: skipCount })}</li>
            <li>{i18n.t('surveyForm:tableImportDryRunErrors', { count: errorCount })}</li>
          </ul>
        )}
        {dryRunJob && (
          <JobErrors
            errorKeyHeaderName="dataImportView:errors.rowNum"
            exportFileName={`${NodeDef.getName(nodeDef)}_ImportError`}
            job={dryRunJob}
          />
        )}
        <ImportStartButton
          className="btn-secondary"
          disabled={!file}
          label="surveyForm:tableImportValidate"
          onUploadComplete={onDryRunJobStart}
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
          onUploadComplete={onImportJobStart}
          startFunction={API.startDataImportFromCsvJob}
          startFunctionParams={{ ...importParams, dryRun: false }}
          testId={TestId.surveyForm.tableImportConfirmBtn}
        />
      </ModalFooter>
    </Modal>
  )
}

export default TableImportDialog
