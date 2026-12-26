import { useMemo } from 'react'

import type { ArenaAnyNodeDef } from '@openforis/arena-core'

import { FileFormats } from '@core/fileFormats'
import * as NodeDef from '@core/survey/nodeDef'
import { ButtonDownload } from '@webapp/components/buttons'
import { type ButtonMenuItem, ButtonMenu } from '@webapp/components/buttons/ButtonMenu'
import * as API from '@webapp/service/api'
import { useSurveyCycleKey, useSurveyId } from '@webapp/store/survey'
import { TestId } from '@webapp/utils/testId'

type TableImportExportMenuProps = {
  nodeDef: ArenaAnyNodeDef
  onDeleteSelectedClick: () => void
  onImportDataClick: () => void
  parentNodeUuid: string
  recordUuid: string
  selectedRowCount: number
}

const TableImportExportMenu = (props: TableImportExportMenuProps) => {
  const { nodeDef, onDeleteSelectedClick, onImportDataClick, parentNodeUuid, recordUuid, selectedRowCount } = props

  const surveyId = useSurveyId()
  const cycle = useSurveyCycleKey()
  const nodeDefUuid = NodeDef.getUuid(nodeDef)
  const nodeDefName = NodeDef.getName(nodeDef)

  const templateDownloadParams = useMemo(
    () => ({
      surveyId,
      cycle,
      nodeDefUuid,
      recordUuid,
      parentNodeUuid,
    }),
    [cycle, nodeDefUuid, parentNodeUuid, recordUuid, surveyId]
  )

  const items: ButtonMenuItem[] = useMemo(
    () => [
      {
        key: FileFormats.csv,
        content: (
          <ButtonDownload
            href={API.getTableImportTemplateUrl({
              ...templateDownloadParams,
              fileFormat: FileFormats.csv,
            })}
            label="dataImportView:downloadTemplate_csv"
            variant="text"
          />
        ),
      },
      {
        key: FileFormats.xlsx,
        content: (
          <ButtonDownload
            href={API.getTableImportTemplateUrl({
              ...templateDownloadParams,
              fileFormat: FileFormats.xlsx,
            })}
            label="dataImportView:downloadTemplate_xlsx"
            variant="text"
          />
        ),
      },
      {
        key: 'import',
        label: 'surveyForm:tableImportData',
        labelIsI18nKey: true,
        onClick: onImportDataClick,
      },
      {
        key: 'delete',
        disabled: selectedRowCount === 0,
        label: 'surveyForm:tableDeleteSelectedRows',
        labelIsI18nKey: true,
        onClick: onDeleteSelectedClick,
      },
    ],
    [onDeleteSelectedClick, onImportDataClick, selectedRowCount, templateDownloadParams]
  )

  return (
    <ButtonMenu
      className="survey-form__table-import-export-menu"
      items={items}
      label="surveyForm:tableImportExportMenu"
      labelIsI18nKey
      testId={TestId.surveyForm.tableImportExportBtn(nodeDefName)}
      variant="text"
    />
  )
}

export default TableImportExportMenu