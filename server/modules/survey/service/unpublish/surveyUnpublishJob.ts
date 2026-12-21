import * as ActivityLog from '@common/activityLog/activityLog'
import Job, { type JobParams } from '@server/job/job'
import * as ActivityLogManager from '@server/modules/activityLog/manager/activityLogManager'
import { RecordsUpdateThreadService } from '@server/modules/record/service/update/surveyRecordsThreadService'

import DataDeleteJob from './jobs/dataDeleteJob'
import SurveyPropsUnpublishPublishJob from './jobs/surveyPropsUnpublishJob'

export default class SurveyUnpublishJob extends Job {
  static readonly type: string = 'SurveyUnpublishJob'

  constructor(params?: Partial<JobParams>) {
    super(SurveyUnpublishJob.type, params, [new SurveyPropsUnpublishPublishJob(), new DataDeleteJob()])
  }

  async onStart() {
    await super.onStart()

    await ActivityLogManager.insert(this.user, this.surveyId, ActivityLog.type.surveyUnpublish, null, false, this.tx)
  }

  async onEnd() {
    await super.onEnd()
    // after commit: the survey may have been cached again by the records thread while the job was running
    if (this.isSucceeded()) RecordsUpdateThreadService.clearSurveyDataFromThread({ surveyId: this.surveyId })
  }
}
