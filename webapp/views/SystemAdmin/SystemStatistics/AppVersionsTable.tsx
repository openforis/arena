import { useMemo } from 'react'
import type { GridColDef } from '@mui/x-data-grid'

import type { SystemStatisticsAppVersion } from '@common/systemDashboard/systemStatisticsTypes'
import { AppInfo } from '@core/app/appInfo'
import * as DateUtils from '@core/dateUtils'
import { DataGrid } from '@webapp/components/DataGrid'
import { useI18n } from '@webapp/store/system'

type AppVersionsTableProps = {
  appVersions: SystemStatisticsAppVersion[]
}

const textOrDash = (value: string): string => value || '-'

const getRowId = (row: SystemStatisticsAppVersion): string => `${row.appId}-${row.appVersion}-${row.platform}`

/**
 * Users, sign-ins and connections of every app version and platform.
 */
export const AppVersionsTable = (props: AppVersionsTableProps) => {
  const { appVersions } = props
  const i18n = useI18n()

  const columns = useMemo<GridColDef[]>(() => {
    const textColumn = (field: string, headerKey: string, valueGetter: (value: string) => string): GridColDef => ({
      field,
      headerName: i18n.t(`systemStatisticsView:appVersions.${headerKey}`),
      flex: 1,
      minWidth: 100,
      valueGetter,
    })
    const numberColumn = (field: string, headerKey: string): GridColDef => ({
      field,
      headerName: i18n.t(`systemStatisticsView:appVersions.${headerKey}`),
      type: 'number',
      flex: 0.6,
      minWidth: 90,
    })
    return [
      textColumn('appId', 'app', (appId) => (appId ? AppInfo.getAppNameById(appId) : '-')),
      textColumn('appVersion', 'version', textOrDash),
      textColumn('platform', 'platform', textOrDash),
      numberColumn('usersCount', 'users'),
      numberColumn('loginsCount', 'logins'),
      numberColumn('connectionsCount', 'connections'),
      {
        ...textColumn(
          'lastSeenAt',
          'lastSeen',
          (lastSeenAt) => DateUtils.convertDateTimeFromISOToDisplay(lastSeenAt) ?? ''
        ),
        minWidth: 150,
      },
    ]
  }, [i18n])

  if (appVersions.length === 0) {
    return <div className="system-admin-page__empty">{i18n.t('systemStatisticsView:appVersions.noActivity')}</div>
  }
  return (
    <div data-testid="system-statistics-app-versions">
      <DataGrid autoHeight columns={columns} density="compact" getRowId={getRowId} hideFooter rows={appVersions} />
    </div>
  )
}
