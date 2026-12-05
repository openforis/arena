import { useMemo } from 'react'

import type { SystemUserAppAccess } from '@common/systemDashboard/systemStatisticsTypes'
import { AppInfo } from '@core/app/appInfo'
import * as DateUtils from '@core/dateUtils'
import { LabelWithTooltip } from '@webapp/components/form/LabelWithTooltip'

type RowProps = { item: SystemUserAppAccess }

const textOrDash = (value: string | null): string => value || '-'

/**
 * Columns of the app access table.
 */
export const useAppAccessColumns = () =>
  useMemo(
    () => [
      {
        key: 'date',
        header: 'systemStatisticsView:appAccess.date',
        width: '7rem',
        renderItem: ({ item }: RowProps) => DateUtils.convertDateFromISOToDisplay(item.date),
        sortable: true,
      },
      {
        key: 'user',
        header: 'systemStatisticsView:appAccess.user',
        renderItem: ({ item }: RowProps) => (
          <LabelWithTooltip label={item.userName ? `${item.userName} (${item.userEmail})` : item.userEmail} />
        ),
        sortable: true,
      },
      {
        key: 'app',
        header: 'systemStatisticsView:appAccess.app',
        width: '10rem',
        renderItem: ({ item }: RowProps) => (item.appId ? AppInfo.getAppNameById(item.appId) : '-'),
        sortable: true,
      },
      {
        key: 'version',
        header: 'systemStatisticsView:appAccess.version',
        width: '7rem',
        renderItem: ({ item }: RowProps) => textOrDash(item.appVersion),
      },
      {
        key: 'platform',
        header: 'systemStatisticsView:appAccess.platform',
        width: '8rem',
        // the user agent tells the browser or device
        renderItem: ({ item }: RowProps) => (
          <span title={item.userAgent ?? undefined}>{textOrDash(item.platform)}</span>
        ),
        sortable: true,
      },
      {
        key: 'logins',
        header: 'systemStatisticsView:appAccess.logins',
        width: '6rem',
        renderItem: ({ item }: RowProps) => item.loginsCount,
      },
      {
        key: 'refreshes',
        header: 'systemStatisticsView:appAccess.refreshes',
        width: '6rem',
        renderItem: ({ item }: RowProps) => item.refreshesCount,
      },
      {
        key: 'connections',
        header: 'systemStatisticsView:appAccess.connections',
        width: '7rem',
        renderItem: ({ item }: RowProps) => item.connectionsCount,
      },
      {
        key: 'firstSeenAt',
        header: 'systemStatisticsView:appAccess.firstSeen',
        width: '10rem',
        renderItem: ({ item }: RowProps) => DateUtils.convertDateTimeFromISOToDisplay(item.firstSeenAt),
      },
      {
        key: 'lastSeenAt',
        header: 'systemStatisticsView:appAccess.lastSeen',
        width: '10rem',
        renderItem: ({ item }: RowProps) => DateUtils.convertDateTimeFromISOToDisplay(item.lastSeenAt),
        sortable: true,
      },
    ],
    []
  )
