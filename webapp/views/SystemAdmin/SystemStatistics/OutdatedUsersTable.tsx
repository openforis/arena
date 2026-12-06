import { useMemo } from 'react'
import { Link } from 'react-router'

import type { SystemStatisticsOutdatedUser } from '@common/systemDashboard/systemStatisticsTypes'
import { AppInfo } from '@core/app/appInfo'
import * as DateUtils from '@core/dateUtils'
import { appModuleUri, systemAdminModules } from '@webapp/app/appModules'
import { DataGrid, type DataGridColumn } from '@webapp/components/DataGrid'
import { TextLink } from '@webapp/components/ui'
import { useI18n } from '@webapp/store/system'

type OutdatedUsersTableProps = {
  outdatedUsers: SystemStatisticsOutdatedUser[]
}

// one of the default page size options of the data grid
const PAGE_SIZE = 25

const getRowId = (row: SystemStatisticsOutdatedUser): string => `${row.userUuid}-${row.appId}-${row.platform}`

// the app usage page reads the search from the URL
const getAppUsageUri = (userEmail: string): string =>
  `${appModuleUri(systemAdminModules.appUsage)}?${new URLSearchParams({ search: userEmail })}`

/**
 * Users whose latest version of an app is older than the latest one in use, the most outdated first.
 */
export const OutdatedUsersTable = (props: OutdatedUsersTableProps) => {
  const { outdatedUsers } = props
  const i18n = useI18n()

  const columns = useMemo<DataGridColumn<SystemStatisticsOutdatedUser>[]>(() => {
    const header = (key: string): string => i18n.t(`systemStatisticsView:outdatedUsers.${key}`)
    return [
      {
        field: 'userEmail',
        headerName: header('user'),
        flex: 1.5,
        minWidth: 200,
        valueGetter: (userEmail: string, row) => (row.userName ? `${row.userName} (${userEmail})` : userEmail),
        renderCell: ({ row, formattedValue }) => (
          <TextLink component={Link} noWrap to={getAppUsageUri(row.userEmail)} title={header('showAppUsage')}>
            {formattedValue}
          </TextLink>
        ),
      },
      {
        field: 'appId',
        headerName: header('app'),
        flex: 0.8,
        minWidth: 110,
        valueGetter: (appId: string) => AppInfo.getAppNameById(appId),
      },
      { field: 'platform', headerName: header('platform'), flex: 0.6, minWidth: 90 },
      { field: 'appVersion', headerName: header('version'), flex: 0.6, minWidth: 90 },
      { field: 'latestVersion', headerName: header('latestVersion'), flex: 0.6, minWidth: 130 },
      {
        field: 'lastSeenAt',
        headerName: header('lastSeen'),
        flex: 1,
        minWidth: 150,
        valueGetter: (lastSeenAt: string) => DateUtils.convertDateTimeFromISOToDisplay(lastSeenAt) ?? '',
      },
    ]
  }, [i18n])

  if (outdatedUsers.length === 0) {
    return <div className="system-admin-page__empty">{i18n.t('systemStatisticsView:outdatedUsers.none')}</div>
  }
  return (
    <div data-testid="system-statistics-outdated-users">
      <DataGrid
        allowExportToCsv
        autoHeight
        columns={columns}
        density="compact"
        exportFileName="outdated-app-users"
        getRowId={getRowId}
        initialState={{ pagination: { paginationModel: { pageSize: PAGE_SIZE } } }}
        rows={outdatedUsers}
      />
    </div>
  )
}
