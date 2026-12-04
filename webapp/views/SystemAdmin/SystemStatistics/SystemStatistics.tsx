import { useMemo } from 'react'
import Box from '@mui/material/Box'
import type React from 'react'

import { Button } from '@webapp/components/buttons'
import LoadingBar from '@webapp/components/LoadingBar'
import { fetchSystemStatistics } from '@webapp/service/api/systemDashboard'
import { useI18n } from '@webapp/store/system'
import { themeColors } from '@webapp/theme/tokens'
import { DashboardKpiCard } from '@webapp/views/Dashboard/components/DashboardKpiCard'
import { DashboardSection } from '@webapp/views/Dashboard/components/DashboardSection'
import { useReloadableData } from '../useReloadableData'

import { AppVersionsTable } from './AppVersionsTable'
import { StatisticsTrendChart } from './StatisticsTrendChart'

const infoTextSx = { fontSize: '0.8rem', color: themeColors.onSurfaceVariant }

type StatisticsSectionProps = {
  titleKey: string
  caption: string
  children: React.ReactNode
}

const StatisticsSection = (props: StatisticsSectionProps) => {
  const { titleKey, caption, children } = props
  return (
    <Box sx={{ flex: '1 1 480px', minWidth: 0 }}>
      <DashboardSection titleKey={titleKey}>
        <Box sx={infoTextSx}>{caption}</Box>
        {children}
      </DashboardSection>
    </Box>
  )
}

const rowSx = { display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'flex-start' }

/**
 * System admin statistics: trends of the active and registered users, app versions in use.
 */
const SystemStatistics = () => {
  const i18n = useI18n()
  const { data: stats, loading, loadFailed, reload } = useReloadableData(fetchSystemStatistics)

  const trends = useMemo(() => {
    if (!stats) return null
    const toPoints = (items: { period: string; usersCount: number }[]) =>
      items.map(({ period, usersCount }) => ({ period, value: usersCount }))
    return {
      daily: toPoints(stats.dailyActiveUsers),
      monthly: toPoints(stats.monthlyActiveUsers),
      registered: toPoints(stats.registeredUsers),
      newUsers: stats.registeredUsers.map(({ period, newUsersCount }) => ({ period, value: newUsersCount })),
    }
  }, [stats])

  if (!stats || !trends) return loadFailed ? null : <LoadingBar />

  const { activeUsersDays: days, months, registeredUsers } = stats
  const currentMonth = registeredUsers.at(-1)
  const lastDaysCaption = i18n.t('systemStatisticsView:lastDays', { days })
  const lastMonthsCaption = i18n.t('systemStatisticsView:lastMonths', { months })
  const usersSeriesName = i18n.t('systemStatisticsView:users')
  const { usersWithoutRegistrationDateCount } = stats
  const registeredUsersCaption = [
    i18n.t('systemStatisticsView:registeredUsersInfo'),
    usersWithoutRegistrationDateCount > 0
      ? i18n.t('systemStatisticsView:usersWithoutRegistrationDate', { usersCount: usersWithoutRegistrationDateCount })
      : null,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <Box
      data-testid="system-statistics"
      sx={{ display: 'flex', flexDirection: 'column', gap: 2, p: 2, overflow: 'auto' }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <Box sx={infoTextSx}>
          {i18n.t('systemStatisticsView:lastUpdate', { time: new Date(stats.dateGenerated).toLocaleTimeString() })}
          {' · '}
          {i18n.t('systemStatisticsView:activeUsersInfo')}
        </Box>
        <Button
          iconName="refresh"
          label="systemDashboardView:refresh"
          disabled={loading}
          onClick={reload}
          size="small"
          testId="system-statistics-refresh"
        />
      </Box>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
        <DashboardKpiCard
          titleKey="systemStatisticsView:kpi.activeUsers"
          value={stats.activeUsersCount}
          accent="activeUsers"
        >
          <Box sx={infoTextSx}>
            {i18n.t('systemStatisticsView:kpi.activeUsersDetail', {
              days,
              webUsersCount: stats.activeWebUsersCount,
              mobileUsersCount: stats.activeMobileUsersCount,
            })}
          </Box>
        </DashboardKpiCard>
        <DashboardKpiCard
          titleKey="systemStatisticsView:kpi.registeredUsers"
          value={currentMonth?.usersCount ?? 0}
          accent="users"
        />
        <DashboardKpiCard
          titleKey="systemStatisticsView:kpi.newUsers"
          value={currentMonth?.newUsersCount ?? 0}
          accent="newUsers"
        />
      </Box>

      <Box sx={rowSx}>
        <StatisticsSection titleKey="systemStatisticsView:dailyActiveUsers" caption={lastDaysCaption}>
          <StatisticsTrendChart data={trends.daily} seriesName={usersSeriesName} testId="system-statistics-daily" />
        </StatisticsSection>
        <StatisticsSection titleKey="systemStatisticsView:monthlyActiveUsers" caption={lastMonthsCaption}>
          <StatisticsTrendChart data={trends.monthly} seriesName={usersSeriesName} testId="system-statistics-monthly" />
        </StatisticsSection>
      </Box>

      <Box sx={rowSx}>
        <StatisticsSection titleKey="systemStatisticsView:registeredUsers" caption={registeredUsersCaption}>
          <StatisticsTrendChart
            data={trends.registered}
            seriesName={usersSeriesName}
            type="line"
            testId="system-statistics-registered"
          />
        </StatisticsSection>
        <StatisticsSection titleKey="systemStatisticsView:newUsers" caption={lastMonthsCaption}>
          <StatisticsTrendChart data={trends.newUsers} seriesName={usersSeriesName} testId="system-statistics-new" />
        </StatisticsSection>
      </Box>

      <DashboardSection titleKey="systemStatisticsView:appVersions.title">
        <Box sx={infoTextSx}>{lastDaysCaption}</Box>
        <AppVersionsTable appVersions={stats.appVersions} />
      </DashboardSection>
    </Box>
  )
}

export default SystemStatistics
