import * as schedule from 'node-schedule'

import { runWithClusterLock } from '@openforis/arena-server'

import * as Log from '@server/log/log'
import * as SurveyService from '@server/modules/survey/service/surveyService'

const Logger = Log.getLogger('StaleSurveySchemasCleanup')

const lockName = 'scheduler-stale-survey-schemas-cleanup'
const task = 'deleting stale survey schemas'

// schemas (and files) of surveys that no longer exist, e.g. left behind by a failed survey creation or import
const deleteStaleSurveySchemas = async (): Promise<void> => {
  try {
    await runWithClusterLock({
      lockName,
      fn: async () => {
        Logger.debug(task)

        const surveyIds = await SurveyService.deleteStaleSurveySchemas()

        if (surveyIds.length > 0) {
          Logger.info(`stale schemas of ${surveyIds.length} surveys deleted (survey ids: ${surveyIds.join(', ')})`)
        } else {
          Logger.debug('no stale survey schemas found')
        }
      },
    })
  } catch (error) {
    Logger.error(`Error ${task}: ${error.toString()}`)
  }
}

export const init = async (): Promise<void> => {
  await deleteStaleSurveySchemas()

  Logger.debug('Schedule job to be executed every day at 01:00')
  schedule.scheduleJob('0 1 * * *', deleteStaleSurveySchemas)
}
