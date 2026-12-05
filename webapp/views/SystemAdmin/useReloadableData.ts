import { useCallback, useEffect, useState } from 'react'

/**
 * Loads data with the given fetch function on mount; `reload` fetches it again keeping the last data visible.
 */
export const useReloadableData = <T>(fetchData: () => Promise<T>) => {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(false)
  const [loadFailed, setLoadFailed] = useState(false)

  useEffect(() => {
    let canceled = false
    fetchData()
      .then((result) => {
        if (!canceled) setData(result)
      })
      // the error is shown by the service errors handler (appErrorsMiddleware)
      .catch(() => {
        if (!canceled) setLoadFailed(true)
      })
    return () => {
      canceled = true
    }
  }, [fetchData])

  const reload = useCallback(async () => {
    setLoading(true)
    try {
      setData(await fetchData())
    } catch {
      // shown by the service errors handler; the last data stays visible
    } finally {
      setLoading(false)
    }
  }, [fetchData])

  return { data, loading, loadFailed, reload }
}
