import { fetchSystemDashboardUsersStats } from '@webapp/service/api/systemDashboard'
import { useReloadableData } from '../useReloadableData'

/**
 * Loads the users stats per country; `reload` fetches them again.
 */
export const useSystemDashboardUsersStats = () => {
  const { data: stats, loading, loadFailed, reload } = useReloadableData(fetchSystemDashboardUsersStats)
  return { stats, loading, loadFailed, reload }
}
