import React, { Suspense } from 'react'

import * as JobSerialized from '@common/job/jobSerialized'

import type { JobErrorsPanelProps } from './JobErrorsPanel'

// the data grid is a big library: loaded only when there are errors to show
const JobErrorsPanel = React.lazy(() => import('./JobErrorsPanel'))

const JobErrors = (props: JobErrorsPanelProps) => {
  if (JobSerialized.getErrorsCount(props.job) === 0) return null

  return (
    <Suspense fallback={null}>
      <JobErrorsPanel {...props} />
    </Suspense>
  )
}

export default JobErrors
