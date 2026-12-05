import * as schedule from 'node-schedule'

import { ServiceRegistry } from '@openforis/arena-core'
import { runWithClusterLock, ServerServiceType, type UserAccessService } from '@openforis/arena-server'

import * as Log from '@server/log/log'

const Logger = Log.getLogger('UserSignInsCleanup')

const lockName = 'scheduler-user-sign-ins-cleanup'
const items = 'sign-ins older than the retention period'
const task = `deleting ${items}`

// sign-ins include the IP address (personal data): kept only for the retention period (see UserAccessService)
const deleteOldUserSignIns = async () => {
  try {
    await runWithClusterLock({
      lockName,
      fn: async () => {
        Logger.debug(task)
        const userAccessService = ServiceRegistry.getInstance().getService(
          ServerServiceType.userAccess
        ) as UserAccessService
        const count = await userAccessService.deleteOldUserSignIns()
        Logger.debug(`${count} ${items} deleted`)
      },
    })
  } catch (error) {
    Logger.error(`Error ${task}: ${error.toString()}`)
  }
}

export const init = async () => {
  await deleteOldUserSignIns()

  Logger.debug('Schedule job to be executed every day at 01:30')
  schedule.scheduleJob('30 1 * * *', async () => deleteOldUserSignIns())
}
