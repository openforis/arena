import '../SystemAdminPage.scss'
import './SystemDashboard.scss'

import { useMemo } from 'react'

import { Button } from '@webapp/components/buttons'
import LoadingBar from '@webapp/components/LoadingBar'
import { useI18n } from '@webapp/store/system'
import { DashboardKpiCard } from '@webapp/views/Dashboard/components/DashboardKpiCard'
import { DashboardSection } from '@webapp/views/Dashboard/components/DashboardSection'

import { MostActiveCountriesTable } from './MostActiveCountriesTable'
import { getMostActiveCountries, summarizeUsersByCountry } from './systemDashboardStats'
import { UsersWorldMap } from './UsersWorldMap'
import { useSystemDashboardUsersStats } from './useSystemDashboardUsersStats'

/**
 * System admin dashboard: users KPIs, users world map and most active countries.
 * New sections can be added below the KPIs row.
 */
const SystemDashboard = () => {
  const i18n = useI18n()
  const { stats, loading, loadFailed, reload } = useSystemDashboardUsersStats()

  const countries = useMemo(() => stats?.countries ?? [], [stats])
  const summary = useMemo(() => summarizeUsersByCountry(countries), [countries])
  const mostActiveCountries = useMemo(() => getMostActiveCountries(countries), [countries])

  if (!stats) return loadFailed ? null : <LoadingBar />

  return (
    <div className="system-admin-page" data-testid="system-dashboard">
      <div className="system-admin-page__header">
        <div className="system-admin-page__info">
          {i18n.t('systemDashboardView:lastUpdate', { time: new Date(stats.dateGenerated).toLocaleTimeString() })}
          {' · '}
          {i18n.t('systemDashboardView:activeUsersInfo', {
            webMinutes: stats.activeWebUsersWindowMinutes,
            mobileMinutes: stats.activeMobileUsersWindowMinutes,
          })}
        </div>
        <Button
          iconName="refresh"
          label="systemDashboardView:refresh"
          disabled={loading}
          onClick={reload}
          size="small"
          testId="system-dashboard-refresh"
        />
      </div>

      <div className="system-admin-page__row">
        <DashboardKpiCard titleKey="systemDashboardView:kpi.totalUsers" value={summary.totalUsers} accent="users" />
        <DashboardKpiCard
          titleKey="systemDashboardView:kpi.activeUsers"
          value={summary.activeUsers}
          accent="activeUsers"
        >
          <div className="system-admin-page__info" data-testid="system-dashboard-active-users-detail">
            {i18n.t('systemDashboardView:kpi.activeUsersDetail', {
              webUsersCount: summary.activeWebUsers,
              mobileUsersCount: summary.activeMobileUsers,
            })}
          </div>
        </DashboardKpiCard>
        <DashboardKpiCard
          titleKey="systemDashboardView:kpi.totalCountries"
          value={summary.totalCountries}
          accent="countries"
        />
        <DashboardKpiCard
          titleKey="systemDashboardView:kpi.activeCountries"
          value={summary.activeCountries}
          accent="activeCountries"
        />
      </div>

      <div className="system-admin-page__row">
        <div className="system-dashboard__map-column">
          <DashboardSection titleKey="systemDashboardView:usersMap.title">
            <UsersWorldMap countries={countries} />
            {summary.usersWithoutCountry > 0 && (
              <div className="system-admin-page__info">
                {i18n.t('systemDashboardView:usersWithoutCountry', { usersCount: summary.usersWithoutCountry })}
              </div>
            )}
          </DashboardSection>
        </div>
        <div className="system-dashboard__table-column">
          <DashboardSection titleKey="systemDashboardView:countriesTable.title">
            <MostActiveCountriesTable countries={mostActiveCountries} />
          </DashboardSection>
        </div>
      </div>
    </div>
  )
}

export default SystemDashboard
