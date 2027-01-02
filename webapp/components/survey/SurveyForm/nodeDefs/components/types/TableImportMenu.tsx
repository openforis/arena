import { useMemo } from 'react'

import type { ArenaAnyNodeDef, ArenaUuid } from '@openforis/arena-core'

import { FileFormats } from '@core/fileFormats'
import * as NodeDef from '@core/survey/nodeDef'
import { ButtonDownload, ButtonMenu, type ButtonMenuItem } from '@webapp/components/buttons'
import * as API from '@webapp/service/api'
import { useSurveyCycleKey, useSurveyId } from '@webapp/store/survey'
import { TestId } from '@webapp/utils/testId'

type TableImportMenuProps = {
  nodeDef: ArenaAnyNodeDef
  onImportDataClick: () => void
  parentNodeUuid: ArenaUuid
  recordUuid: ArenaUuid
}

const TableImportMenu = (props: TableImportMenuProps) => {
  const { nodeDef, onImportDataClick, parentNodeUuid, recordUuid } = props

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
    ],
    [onImportDataClick, templateDownloadParams]
  )

  return (
    <ButtonMenu
      className="survey-form__table-import-menu"
      items={items}
      label="common.import"
      testId={TestId.surveyForm.tableImportBtn(nodeDefName)}
    />
  )
}

export default TableImportMenu
