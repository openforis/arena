import '../SystemAdminPage.scss'
import './SystemStatistics.scss'

import { useMemo } from 'react'
import type React from 'react'

import { Button } from '@webapp/components/buttons'
import LoadingBar from '@webapp/components/LoadingBar'
import { fetchSystemStatistics } from '@webapp/service/api/systemDashboard'
import { useI18n } from '@webapp/store/system'
import { DashboardKpiCard } from '@webapp/views/Dashboard/components/DashboardKpiCard'
import { DashboardSection } from '@webapp/views/Dashboard/components/DashboardSection'
import { useReloadableData } from '../useReloadableData'

import { AppVersionsTable } from './AppVersionsTable'
import { StatisticsTrendChart } from './StatisticsTrendChart'

type StatisticsSectionProps = {
  titleKey: string
  caption: string
  children: React.ReactNode
}

const StatisticsSection = (props: StatisticsSectionProps) => {
  const { titleKey, caption, children } = props
  return (
    <div className="system-statistics__section">
      <DashboardSection titleKey={titleKey}>
        <div className="system-admin-page__info">{caption}</div>
        {children}
      </DashboardSection>
    </div>
  )
}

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
    <div className="system-admin-page" data-testid="system-statistics">
      <div className="system-admin-page__header">
        <div className="system-admin-page__info">
          {i18n.t('systemStatisticsView:lastUpdate', { time: new Date(stats.dateGenerated).toLocaleTimeString() })}
          {' · '}
          {i18n.t('systemStatisticsView:activeUsersInfo')}
        </div>
        <Button
          iconName="refresh"
          label="systemDashboardView:refresh"
          disabled={loading}
          onClick={reload}
          size="small"
          testId="system-statistics-refresh"
        />
      </div>

      <div className="system-admin-page__row">
        <DashboardKpiCard
          titleKey="systemStatisticsView:kpi.activeUsers"
          value={stats.activeUsersCount}
          accent="activeUsers"
        >
          <div className="system-admin-page__info">
            {i18n.t('systemStatisticsView:kpi.activeUsersDetail', {
              days,
              webUsersCount: stats.activeWebUsersCount,
              mobileUsersCount: stats.activeMobileUsersCount,
            })}
          </div>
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
      </div>

      <div className="system-admin-page__row">
        <StatisticsSection titleKey="systemStatisticsView:dailyActiveUsers" caption={lastDaysCaption}>
          <StatisticsTrendChart data={trends.daily} seriesName={usersSeriesName} testId="system-statistics-daily" />
        </StatisticsSection>
        <StatisticsSection titleKey="systemStatisticsView:monthlyActiveUsers" caption={lastMonthsCaption}>
          <StatisticsTrendChart data={trends.monthly} seriesName={usersSeriesName} testId="system-statistics-monthly" />
        </StatisticsSection>
      </div>

      <div className="system-admin-page__row">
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
      </div>

      <DashboardSection titleKey="systemStatisticsView:appVersions.title">
        <div className="system-admin-page__info">{lastDaysCaption}</div>
        <AppVersionsTable appVersions={stats.appVersions} />
      </DashboardSection>
    </div>
  )
}

export default SystemStatistics
