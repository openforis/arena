import { useMemo } from 'react'

import type { SystemStatisticsVersionAdoption } from '@common/systemDashboard/systemStatisticsTypes'
import { AreaChart } from '@webapp/charts/AreaChart'
import { useI18n } from '@webapp/store/system'

import { getVersionColor, olderVersionsColor } from './versionColors'

type VersionAdoptionChartProps = {
  versionAdoption: SystemStatisticsVersionAdoption
}

const HEIGHT = 260

const olderKey = 'older'

// weeks start on a UTC date: formatted in UTC so that they don't move to the previous day
const formatWeek = (period: string, language: string): string =>
  new Date(period).toLocaleDateString(language, { timeZone: 'UTC', day: 'numeric', month: 'short' })

/**
 * Users per week of the newest versions (stacked, the oldest at the bottom), the other ones grouped as older.
 */
export const VersionAdoptionChart = (props: VersionAdoptionChartProps) => {
  const { versionAdoption } = props
  const { versions, weeks } = versionAdoption
  const i18n = useI18n()
  const { language } = i18n

  const hasOlder = weeks.some((week) => week.olderUsersCount > 0)

  const { chartData, dataKeys, dataNames, dataColors } = useMemo(() => {
    // recharts reads dotted keys (e.g. 3.0.1) as paths: keys from the version rank (0 = newest)
    const versionKey = (rank: number): string => `version${rank}`
    // oldest first: stacked from the bottom
    const ranksAsc = versions.map((_version, rank) => rank).reverse()
    return {
      chartData: weeks.map(({ period, usersCountByVersion, olderUsersCount }) => ({
        label: formatWeek(period, language),
        [olderKey]: olderUsersCount,
        ...Object.fromEntries(versions.map((version, rank) => [versionKey(rank), usersCountByVersion[version] ?? 0])),
      })),
      dataKeys: [...(hasOlder ? [olderKey] : []), ...ranksAsc.map(versionKey)],
      dataNames: [
        ...(hasOlder ? [i18n.t('systemStatisticsView:versionAdoption.older')] : []),
        ...ranksAsc.map((rank) => versions[rank]),
      ],
      dataColors: [...(hasOlder ? [olderVersionsColor] : []), ...ranksAsc.map(getVersionColor)],
    }
  }, [hasOlder, i18n, language, versions, weeks])

  if (versions.length === 0) {
    return <div className="system-admin-page__empty">{i18n.t('systemStatisticsView:appVersions.noActivity')}</div>
  }
  return (
    <div
      className="system-statistics__chart"
      data-testid="system-statistics-version-adoption"
      style={{ height: HEIGHT }}
    >
      <AreaChart
        allowDecimals={false}
        compact
        data={chartData}
        dataColors={dataColors}
        dataKeys={dataKeys}
        dataNames={dataNames}
        labelDataKey="label"
        showLegend
        stacked
      />
    </div>
  )
}
