import { useCallback, useEffect, useState } from 'react'

import type { ArenaUuid } from '@openforis/arena-core'

import useInterval from '@webapp/components/hooks/useInterval'
import * as API from '@webapp/service/api'

export type JobMonitorSummary = {
  uuid: ArenaUuid
  type: string
  status: string
  pending: boolean
  running: boolean
  succeeded: boolean
  canceled: boolean
  failed: boolean
  ended: boolean
  total: number
  processed: number
  progressPercent: number
  elapsedMillis: number
  userUuid: ArenaUuid
  userName: string | null
  userEmail: string | null
  surveyId: number | null
  surveyName: string | null
  dateCreated: string
}

type UseJobsMonitorResult = {
  jobs: JobMonitorSummary[]
  loading: boolean
  refresh: () => Promise<void>
}

const refreshIntervalMillis = 10000

export const useJobsMonitor = (): UseJobsMonitorResult => {
  const [jobs, setJobs] = useState<JobMonitorSummary[]>([])
  const [loading, setLoading] = useState(true)

  const fetchJobs = useCallback(async () => {
    const data = await API.fetchAllJobs()
    setJobs(data)
    setLoading(false)
  }, [])

  useEffect(() => {
    const loadJobs = async () => {
      await fetchJobs()
    }
    void loadJobs()
  }, [fetchJobs])

  useInterval(fetchJobs, refreshIntervalMillis)

  return { jobs, loading, refresh: fetchJobs }
}
