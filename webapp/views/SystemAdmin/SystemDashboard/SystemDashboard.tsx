import { useMemo } from 'react'
import Box from '@mui/material/Box'

import { Button } from '@webapp/components/buttons'
import LoadingBar from '@webapp/components/LoadingBar'
import { useI18n } from '@webapp/store/system'
import { themeColors } from '@webapp/theme/tokens'
import { DashboardKpiCard } from '@webapp/views/Dashboard/components/DashboardKpiCard'
import { DashboardSection } from '@webapp/views/Dashboard/components/DashboardSection'

import { MostActiveCountriesTable } from './MostActiveCountriesTable'
import { getMostActiveCountries, summarizeUsersByCountry } from './systemDashboardStats'
import { UsersWorldMap } from './UsersWorldMap'
import { useSystemDashboardUsersStats } from './useSystemDashboardUsersStats'

const infoTextSx = { fontSize: '0.8rem', color: themeColors.onSurfaceVariant }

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
    <Box
      data-testid="system-dashboard"
      sx={{ display: 'flex', flexDirection: 'column', gap: 2, p: 2, overflow: 'auto' }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <Box sx={infoTextSx}>
          {i18n.t('systemDashboardView:lastUpdate', { time: new Date(stats.dateGenerated).toLocaleTimeString() })}
          {' · '}
          {i18n.t('systemDashboardView:activeUsersInfo', {
            webMinutes: stats.activeWebUsersWindowMinutes,
            mobileMinutes: stats.activeMobileUsersWindowMinutes,
          })}
        </Box>
        <Button
          iconName="refresh"
          label="systemDashboardView:refresh"
          disabled={loading}
          onClick={reload}
          size="small"
          testId="system-dashboard-refresh"
        />
      </Box>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
        <DashboardKpiCard titleKey="systemDashboardView:kpi.totalUsers" value={summary.totalUsers} accent="users" />
        <DashboardKpiCard
          titleKey="systemDashboardView:kpi.activeUsers"
          value={summary.activeUsers}
          accent="activeUsers"
        >
          <Box sx={infoTextSx} data-testid="system-dashboard-active-users-detail">
            {i18n.t('systemDashboardView:kpi.activeUsersDetail', {
              webUsersCount: summary.activeWebUsers,
              mobileUsersCount: summary.activeMobileUsers,
            })}
          </Box>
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
      </Box>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'flex-start' }}>
        <Box sx={{ flex: '2 1 600px', minWidth: 0 }}>
          <DashboardSection titleKey="systemDashboardView:usersMap.title">
            <UsersWorldMap countries={countries} />
            {summary.usersWithoutCountry > 0 && (
              <Box sx={infoTextSx}>
                {i18n.t('systemDashboardView:usersWithoutCountry', { usersCount: summary.usersWithoutCountry })}
              </Box>
            )}
          </DashboardSection>
        </Box>
        <Box sx={{ flex: '1 1 400px', minWidth: 0 }}>
          <DashboardSection titleKey="systemDashboardView:countriesTable.title">
            <MostActiveCountriesTable countries={mostActiveCountries} />
          </DashboardSection>
        </Box>
      </Box>
    </Box>
  )
}

export default SystemDashboard
