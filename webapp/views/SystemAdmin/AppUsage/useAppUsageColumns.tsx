import { useMemo } from 'react'

import type { SystemUserAppUsage } from '@common/systemDashboard/systemStatisticsTypes'
import { AppInfo } from '@core/app/appInfo'
import * as DateUtils from '@core/dateUtils'
import { LabelWithTooltip } from '@webapp/components/form/LabelWithTooltip'

type RowProps = { item: SystemUserAppUsage }

const textOrDash = (value: string | null): string => value || '-'

/**
 * Columns of the app usage table.
 */
export const useAppUsageColumns = () =>
  useMemo(
    () => [
      {
        key: 'date',
        header: 'systemStatisticsView:appUsage.date',
        width: '7rem',
        renderItem: ({ item }: RowProps) => DateUtils.convertDateFromISOToDisplay(item.date),
        sortable: true,
      },
      {
        key: 'user',
        header: 'systemStatisticsView:appUsage.user',
        renderItem: ({ item }: RowProps) => (
          <LabelWithTooltip label={item.userName ? `${item.userName} (${item.userEmail})` : item.userEmail} />
        ),
        sortable: true,
      },
      {
        key: 'app',
        header: 'systemStatisticsView:appUsage.app',
        width: '10rem',
        renderItem: ({ item }: RowProps) => (item.appId ? AppInfo.getAppNameById(item.appId) : '-'),
        sortable: true,
      },
      {
        key: 'version',
        header: 'systemStatisticsView:appUsage.version',
        width: '7rem',
        renderItem: ({ item }: RowProps) => textOrDash(item.appVersion),
      },
      {
        key: 'platform',
        header: 'systemStatisticsView:appUsage.platform',
        width: '8rem',
        // the user agent tells the browser or device
        renderItem: ({ item }: RowProps) => (
          <span title={item.userAgent ?? undefined}>{textOrDash(item.platform)}</span>
        ),
        sortable: true,
      },
      {
        key: 'logins',
        header: 'systemStatisticsView:appUsage.logins',
        width: '6rem',
        renderItem: ({ item }: RowProps) => item.loginsCount,
      },
      {
        key: 'refreshes',
        header: 'systemStatisticsView:appUsage.refreshes',
        width: '6rem',
        renderItem: ({ item }: RowProps) => item.refreshesCount,
      },
      {
        key: 'connections',
        header: 'systemStatisticsView:appUsage.connections',
        width: '7rem',
        renderItem: ({ item }: RowProps) => item.connectionsCount,
      },
      {
        key: 'firstSeenAt',
        header: 'systemStatisticsView:appUsage.firstSeen',
        width: '10rem',
        renderItem: ({ item }: RowProps) => DateUtils.convertDateTimeFromISOToDisplay(item.firstSeenAt),
      },
      {
        key: 'lastSeenAt',
        header: 'systemStatisticsView:appUsage.lastSeen',
        width: '10rem',
        renderItem: ({ item }: RowProps) => DateUtils.convertDateTimeFromISOToDisplay(item.lastSeenAt),
        sortable: true,
      },
    ],
    []
  )
