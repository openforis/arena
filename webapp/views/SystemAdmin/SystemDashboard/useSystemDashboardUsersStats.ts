import { useCallback, useEffect, useState } from 'react'

import type { SystemDashboardUsersStats } from '@common/systemDashboard/systemDashboardTypes'
import { fetchSystemDashboardUsersStats } from '@webapp/service/api/systemDashboard'

/**
 * Loads the users stats per country; `reload` fetches them again.
 */
export const useSystemDashboardUsersStats = () => {
  const [stats, setStats] = useState<SystemDashboardUsersStats | null>(null)
  const [loading, setLoading] = useState(false)
  const [loadFailed, setLoadFailed] = useState(false)

  useEffect(() => {
    let canceled = false
    fetchSystemDashboardUsersStats()
      .then((result) => {
        if (!canceled) setStats(result)
      })
      // the error is shown by the service errors handler (appErrorsMiddleware)
      .catch(() => {
        if (!canceled) setLoadFailed(true)
      })
    return () => {
      canceled = true
    }
  }, [])

  const reload = useCallback(async () => {
    setLoading(true)
    try {
      setStats(await fetchSystemDashboardUsersStats())
    } catch {
      // shown by the service errors handler; the last stats stay visible
    } finally {
      setLoading(false)
    }
  }, [])

  return { stats, loading, loadFailed, reload }
}
