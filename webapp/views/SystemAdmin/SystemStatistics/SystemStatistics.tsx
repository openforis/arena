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

import { AppPlatformsTable } from './AppPlatformsTable'
import { OutdatedUsersTable } from './OutdatedUsersTable'
import { RStudioSurveysTable } from './RStudioSurveysTable'
import { StatisticsTrendChart } from './StatisticsTrendChart'
import { VersionAdoptionChart } from './VersionAdoptionChart'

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
 * System admin statistics: trends of the active and registered users, app versions in use and their adoption,
 * RStudio instances created (when logged in the activity log).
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
      rStudioInstances: (stats.rStudio?.monthly ?? []).map(({ period, instancesCount }) => ({
        period,
        value: instancesCount,
      })),
    }
  }, [stats])

  if (!stats || !trends) return loadFailed ? null : <LoadingBar />

  const { activeUsersDays: days, months, registeredUsers, mobileUsersCount, mobileUsersOnLatestVersionCount } = stats
  const currentMonth = registeredUsers.at(-1)
  const lastDaysCaption = i18n.t('systemStatisticsView:lastDays', { days })
  const lastMonthsCaption = i18n.t('systemStatisticsView:lastMonths', { months })
  const usersSeriesName = i18n.t('systemStatisticsView:users')
  const mobileOnLatestVersionPercent =
    mobileUsersCount > 0 ? Math.round((mobileUsersOnLatestVersionCount * 100) / mobileUsersCount) : null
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
        <DashboardKpiCard
          titleKey="systemStatisticsView:kpi.mobileUsersOnLatestVersion"
          value={mobileOnLatestVersionPercent === null ? '-' : `${mobileOnLatestVersionPercent}%`}
          accent="mobileLatestVersion"
          testId="system-statistics-kpi-mobile-latest-version"
        >
          <div className="system-admin-page__info">
            {i18n.t('systemStatisticsView:kpi.mobileUsersOnLatestVersionDetail', {
              days,
              usersCount: mobileUsersOnLatestVersionCount,
              mobileUsersCount,
            })}
          </div>
        </DashboardKpiCard>
        <DashboardKpiCard
          titleKey="systemStatisticsView:kpi.mobilePlatforms"
          value={`${stats.androidUsersCount} / ${stats.iosUsersCount}`}
          accent="mobilePlatforms"
          testId="system-statistics-kpi-mobile-platforms"
        >
          <div className="system-admin-page__info">
            {i18n.t('systemStatisticsView:kpi.mobilePlatformsDetail', { days })}
          </div>
        </DashboardKpiCard>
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
        <div className="system-admin-page__info">
          {lastDaysCaption}
          {' · '}
          {i18n.t('systemStatisticsView:appVersions.info')}
        </div>
        <AppPlatformsTable appPlatforms={stats.appPlatforms} />
      </DashboardSection>

      <DashboardSection titleKey="systemStatisticsView:outdatedUsers.title">
        <div className="system-admin-page__info">
          {lastDaysCaption}
          {' · '}
          {i18n.t('systemStatisticsView:outdatedUsers.info')}
        </div>
        <OutdatedUsersTable outdatedUsers={stats.outdatedUsers} />
      </DashboardSection>

      <DashboardSection titleKey="systemStatisticsView:versionAdoption.title">
        <div className="system-admin-page__info">
          {i18n.t('systemStatisticsView:lastWeeks', { weeks: stats.versionAdoptionWeeks })}
          {' · '}
          {i18n.t('systemStatisticsView:versionAdoption.info')}
        </div>
        <VersionAdoptionChart versionAdoption={stats.mobileVersionAdoption} />
      </DashboardSection>

      {stats.rStudio && (
        <div className="system-admin-page__row">
          <StatisticsSection
            titleKey="systemStatisticsView:rStudio.title"
            caption={`${lastMonthsCaption} · ${i18n.t('systemStatisticsView:rStudio.info')}`}
          >
            <div className="system-admin-page__info" data-testid="system-statistics-rstudio-recent">
              {i18n.t('systemStatisticsView:rStudio.recent', {
                days,
                instancesCount: stats.rStudio.instancesCount,
                usersCount: stats.rStudio.usersCount,
              })}
            </div>
            <StatisticsTrendChart
              data={trends.rStudioInstances}
              seriesName={i18n.t('systemStatisticsView:rStudio.instances')}
              testId="system-statistics-rstudio-monthly"
            />
          </StatisticsSection>
          <StatisticsSection titleKey="systemStatisticsView:rStudio.surveysTitle" caption={lastMonthsCaption}>
            <RStudioSurveysTable surveys={stats.rStudio.surveys} />
          </StatisticsSection>
        </div>
      )}
    </div>
  )
}

export default SystemStatistics
