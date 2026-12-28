import * as schedule from 'node-schedule'

import { runWithClusterLock } from '@openforis/arena-server'

import * as Log from '@server/log/log'

const Logger = Log.getLogger('RecordPreviewCleanup')

import * as RecordService from '@server/modules/record/service/recordService'

const lockName = 'scheduler-record-preview-cleanup'

// only records older than 24 hours, also at startup: newer ones may be open in a form preview on another instance
const deleteRecordsPreview = async () => {
  try {
    await runWithClusterLock({
      lockName,
      fn: async () => {
        Logger.debug('Deleting stale preview records')

        const count = await RecordService.deleteRecordsPreview(true)

        Logger.debug(`${count} stale preview records deleted`)
      },
    })
  } catch (error) {
    Logger.error(`Error deleting stale preview records: ${error.toString()}`)
  }
}

export const init = async () => {
  await deleteRecordsPreview()

  Logger.debug('Schedule job to be executed every day at 00:00')
  schedule.scheduleJob('0 0 * * *', deleteRecordsPreview)
}
