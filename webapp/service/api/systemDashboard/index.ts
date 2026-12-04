import axios from 'axios'

import type { SystemDashboardUsersStats } from '@common/systemDashboard/systemDashboardTypes'

/**
 * Fetches the number of registered and active users per country (system admins only).
 */
export const fetchSystemDashboardUsersStats = async (): Promise<SystemDashboardUsersStats> => {
  const { data } = await axios.get('/api/admin/dashboard/users-stats')
  return data
}
