import axios from 'axios'

import type { SystemDashboardUsersStats } from '@common/systemDashboard/systemDashboardTypes'
import type { SystemStatistics } from '@common/systemDashboard/systemStatisticsTypes'

/**
 * Fetches the number of registered and active users per country (system admins only).
 */
export const fetchSystemDashboardUsersStats = async (): Promise<SystemDashboardUsersStats> => {
  const { data } = await axios.get('/api/admin/dashboard/users-stats')
  return data
}

/**
 * Fetches the trends of the active and registered users and the app versions in use (system admins only).
 */
export const fetchSystemStatistics = async (): Promise<SystemStatistics> => {
  const { data } = await axios.get('/api/admin/dashboard/statistics')
  return data
}
