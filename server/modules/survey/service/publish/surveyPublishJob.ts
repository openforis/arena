import * as ActivityLog from '@common/activityLog/activityLog'
import Job, { type JobParams } from '@server/job/job'
import * as ActivityLogManager from '@server/modules/activityLog/manager/activityLogManager'
import { RecordsUpdateThreadService } from '@server/modules/record/service/update/surveyRecordsThreadService'
import * as SurveyManager from '@server/modules/survey/manager/surveyManager'
import RecordCheckJob from '@server/modules/survey/service/recordCheckJob'
import SurveyDependencyGraphsGenerationJob from '@server/modules/survey/service/surveyDependencyGraphsGenerationJob'
import SurveyRdbCreationJob from '@server/modules/surveyRdb/service/surveyRdbCreationJob'

import CategoriesValidationJob from './jobs/categoriesValidationJob'
import ChainsCyclesCheckJob from './jobs/chainsCyclesCheckJob'
import ChainsSamplingNodeDefsCheckJob from './jobs/chainsSamplingNodeDefsCheckJob'
import ChainsValidationJob from './jobs/chainsValidationJob'
import CyclesDeletedCheckJob from './jobs/cyclesDeletedCheckJob'
import NodeDefsValidationJob from './jobs/nodeDefsValidationJob'
import SurveyInfoValidationJob from './jobs/surveyInfoValidationJob'
import SurveyPropsPublishJob from './jobs/surveyPropsPublishJob'
import TaxonomiesValidationJob from './jobs/taxonomiesValidationJob'

export default class SurveyPublishJob extends Job {
  static readonly type: string = 'SurveyPublishJob'

  constructor(params?: Partial<JobParams>) {
    super(SurveyPublishJob.type, params, [
      new NodeDefsValidationJob(),
      new CategoriesValidationJob(),
      new TaxonomiesValidationJob(),
      new SurveyInfoValidationJob(),
      new CyclesDeletedCheckJob(),
      new ChainsCyclesCheckJob(),
      new ChainsSamplingNodeDefsCheckJob(),
      new ChainsValidationJob(),
      // Record check must be executed before publishing survey props
      new RecordCheckJob(),
      new SurveyPropsPublishJob(),
      new SurveyDependencyGraphsGenerationJob(),
      new SurveyRdbCreationJob(),
    ])
  }

  async onStart() {
    await super.onStart()

    await ActivityLogManager.insert(this.user, this.surveyId, ActivityLog.type.surveyPublish, null, false, this.tx)
  }

  async onEnd() {
    await super.onEnd()
    if (this.isSucceeded()) {
      // after commit: the survey may have been cached again by the records thread while the job was running
      RecordsUpdateThreadService.clearSurveyDataFromThread({ surveyId: this.surveyId })
      try {
        // After successful publish, delete unused survey files
        // note: run it out of DB transaction; file content cannot be deleted permanently until transation on DB is committed
        await SurveyManager.deleteUnusedSurveyFiles(this.surveyId)
      } catch (error) {
        this.logError('Error deleting unused survey files after publish', { error: error?.message ?? String(error) })
      }
    }
  }
}
