import type { ArenaUser, ArenaUuid } from '@openforis/arena-core'

import * as JobManager from '@server/job/jobManager'

import { GeoJsonDataExportJob } from './geoJsonDataExportJob'
import SamplingPointDataWhispJob from './whispSamplingPointData/samplingPointDataWhispJob'

const startGeoJsonCoordinateFeaturesGenerationJob = ({
  user,
  surveyId,
  cycle,
  attributeDefUuid,
}: {
  user: ArenaUser
  surveyId: number
  cycle: string
  attributeDefUuid: ArenaUuid
}) => {
  const job = new GeoJsonDataExportJob({ user, surveyId, cycle, attributeDefUuid })
  return JobManager.enqueueJob(job)
}

const startSamplingPointDataWhispJob = ({ user, surveyId }: { user: ArenaUser; surveyId: number }) => {
  const job = new SamplingPointDataWhispJob({ user, surveyId })
  return JobManager.enqueueJob(job)
}

export const GeoService = {
  startGeoJsonCoordinateFeaturesGenerationJob,
  startSamplingPointDataWhispJob,
}
