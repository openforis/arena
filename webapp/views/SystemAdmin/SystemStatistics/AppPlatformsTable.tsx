import { useMemo } from 'react'

import type { SystemStatisticsAppPlatform } from '@common/systemDashboard/systemStatisticsTypes'
import { AppInfo } from '@core/app/appInfo'
import * as DateUtils from '@core/dateUtils'
import { DataGrid, type DataGridColumn } from '@webapp/components/DataGrid'
import { useI18n } from '@webapp/store/system'

import { VersionMixBar } from './VersionMixBar'

type AppPlatformsTableProps = {
  appPlatforms: SystemStatisticsAppPlatform[]
}

const textOrDash = (value: string | null): string => value || '-'

const getRowId = (row: SystemStatisticsAppPlatform): string => `${row.appId}-${row.platform}`

const percent = (count: number, total: number): number => (total > 0 ? Math.round((count * 100) / total) : 0)

/**
 * Users of every app and platform, each one counted once with the latest version they used.
 */
export const AppPlatformsTable = (props: AppPlatformsTableProps) => {
  const { appPlatforms } = props
  const i18n = useI18n()

  const columns = useMemo<DataGridColumn<SystemStatisticsAppPlatform>[]>(() => {
    const header = (key: string): string => i18n.t(`systemStatisticsView:appVersions.${key}`)
    const numberColumn = (field: string, headerKey: string): DataGridColumn<SystemStatisticsAppPlatform> => ({
      field,
      headerName: header(headerKey),
      type: 'number',
      flex: 0.5,
      minWidth: 80,
    })
    return [
      {
        field: 'appId',
        headerName: header('app'),
        flex: 1,
        minWidth: 120,
        valueGetter: (appId: string) =>
          appId ? AppInfo.getAppNameById(appId) : i18n.t('systemStatisticsView:appVersions.unknownApp'),
        renderCell: ({ row, formattedValue }) =>
          row.appId ? formattedValue : <span title={header('unknownAppInfo')}>{formattedValue}</span>,
      },
      { field: 'platform', headerName: header('platform'), flex: 0.6, minWidth: 90, valueGetter: textOrDash },
      numberColumn('usersCount', 'users'),
      {
        field: 'latestVersion',
        headerName: header('latestVersion'),
        flex: 0.8,
        minWidth: 130,
        valueGetter: textOrDash,
      },
      {
        ...numberColumn('latestVersionUsersCount', 'onLatestVersion'),
        minWidth: 110,
        valueFormatter: (value: number, row) =>
          row.latestVersion ? `${value} (${percent(value, row.usersCount)}%)` : '-',
      },
      numberColumn('outdatedUsersCount', 'outdated'),
      {
        field: 'versions',
        headerName: header('versionMix'),
        flex: 1,
        minWidth: 140,
        sortable: false,
        renderCell: ({ row }) => (
          <div className="system-statistics__version-mix-cell">
            <VersionMixBar versions={row.versions} usersCount={row.usersCount} />
          </div>
        ),
      },
      {
        field: 'lastSeenAt',
        headerName: header('lastSeen'),
        flex: 1,
        minWidth: 150,
        valueGetter: (lastSeenAt: string) => DateUtils.convertDateTimeFromISOToDisplay(lastSeenAt) ?? '',
      },
    ]
  }, [i18n])

  if (appPlatforms.length === 0) {
    return <div className="system-admin-page__empty">{i18n.t('systemStatisticsView:appVersions.noActivity')}</div>
  }
  return (
    <div data-testid="system-statistics-app-platforms">
      <DataGrid autoHeight columns={columns} density="compact" getRowId={getRowId} hideFooter rows={appPlatforms} />
    </div>
  )
}
