import { useMemo } from 'react'

import type { SystemStatisticsRStudioSurvey } from '@common/systemDashboard/systemStatisticsTypes'
import * as DateUtils from '@core/dateUtils'
import { DataGrid, type DataGridColumn } from '@webapp/components/DataGrid'
import { useI18n } from '@webapp/store/system'

type RStudioSurveysTableProps = {
  surveys: SystemStatisticsRStudioSurvey[]
}

// one of the default page size options of the data grid
const PAGE_SIZE = 25

const getRowId = (row: SystemStatisticsRStudioSurvey): number => row.surveyId

/**
 * RStudio instances created and their users per survey, the most used survey first.
 */
export const RStudioSurveysTable = (props: RStudioSurveysTableProps) => {
  const { surveys } = props
  const i18n = useI18n()

  const columns = useMemo<DataGridColumn<SystemStatisticsRStudioSurvey>[]>(() => {
    const header = (key: string): string => i18n.t(`systemStatisticsView:rStudio.${key}`)
    return [
      { field: 'surveyName', headerName: header('survey'), flex: 1.5, minWidth: 200 },
      { field: 'instancesCount', headerName: header('instances'), type: 'number', flex: 0.6, minWidth: 100 },
      { field: 'usersCount', headerName: header('users'), type: 'number', flex: 0.6, minWidth: 100 },
      {
        field: 'lastCreatedAt',
        headerName: header('lastCreated'),
        flex: 1,
        minWidth: 190,
        valueGetter: (lastCreatedAt: string) => DateUtils.convertDateTimeFromISOToDisplay(lastCreatedAt) ?? '',
      },
    ]
  }, [i18n])

  if (surveys.length === 0) {
    return <div className="system-admin-page__empty">{i18n.t('systemStatisticsView:rStudio.none')}</div>
  }
  return (
    <div data-testid="system-statistics-rstudio-surveys">
      <DataGrid
        allowExportToCsv
        autoHeight
        columns={columns}
        density="compact"
        exportFileName="rstudio-instances-per-survey"
        getRowId={getRowId}
        initialState={{ pagination: { paginationModel: { pageSize: PAGE_SIZE } } }}
        rows={surveys}
      />
    </div>
  )
}
