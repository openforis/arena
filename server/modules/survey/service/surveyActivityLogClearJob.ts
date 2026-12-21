import { Schemata } from '@openforis/arena-server'

import * as DbUtils from '@server/db/dbUtils'
import Job, { type JobParams } from '@server/job/job'
import { RecordsUpdateThreadService } from '@server/modules/record/service/update/surveyRecordsThreadService'
import * as SurveyManager from '../manager/surveyManager'

export default class SurveyActivityLogClearJob extends Job {
  static readonly type: string = 'SurveyActivityLogClearJob'

  constructor(params?: Partial<JobParams>) {
    super(SurveyActivityLogClearJob.type, params)
  }

  async execute() {
    const { context, tx } = this
    const { surveyId } = context

    this.total = 1

    await SurveyManager.deleteAllActivityLog({ surveyId }, tx)
    this.incrementProcessedItems()
  }

  async onEnd() {
    await super.onEnd()
    if (!this.isSucceeded()) return
    // after commit: the survey may have been cached again by the records thread while the job was running
    RecordsUpdateThreadService.clearSurveyDataFromThread({ surveyId: this.context.surveyId })
    // VACUUM after the delete has been committed: before that, the deleted rows are not dead yet
    try {
      const schema = Schemata.getSchemaSurvey(this.context.surveyId)
      await DbUtils.vacuumTable({ schema, table: 'activity_log' })
    } catch (error) {
      this.logWarn(`error running VACUUM on activity_log: ${error}`)
    }
  }
}
