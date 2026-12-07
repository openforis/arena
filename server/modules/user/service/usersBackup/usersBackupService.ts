import type { ArenaUser } from '@openforis/arena-core'

import { isUuid } from '@core/uuid'
import * as JobManager from '@server/job/jobManager'
import * as JobUtils from '@server/job/jobUtils'
import * as TempFileManager from '@server/modules/file/manager/tempFileManager'

import UsersBackupExportJob from './usersBackupExportJob'
import { UsersBackupFileReader } from './usersBackupFileReader'
import UsersBackupImportJob from './usersBackupImportJob'
import { UsersBackupPreview, UsersBackupUserAction } from './usersBackupModel'
import { buildUsersBackupPreviewUsers } from './usersBackupPreviewBuilder'

const startExportJob = ({
  user,
  includePasswords = true,
  emails = null,
  serverUrl,
}: {
  user: ArenaUser
  includePasswords?: boolean
  // when null, all the users are exported
  emails?: string[] | null
  serverUrl: string
}) => {
  if (emails !== null && (!Array.isArray(emails) || emails.some((email) => typeof email !== 'string'))) {
    throw new Error('Invalid emails parameter')
  }
  const job = new UsersBackupExportJob({ user, includePasswords, emails, serverUrl })
  JobManager.enqueueJob(job)
  return JobUtils.jobToJSON(job)
}

// Stores the uploaded backup as a job input file (kept until the import is started or canceled; tempFileName is its id)
// and returns, for every user in it, if it already exists in this server.
const readImportPreview = async ({ uploadedFilePath }: { uploadedFilePath: string }): Promise<UsersBackupPreview> => {
  const tempFileName = await TempFileManager.storeJobInputFile({ filePath: uploadedFilePath })
  let fileZip = null
  try {
    const filePath = await TempFileManager.getJobInputFilePath({ inputFileId: tempFileName })
    fileZip = await UsersBackupFileReader.open(filePath)
    const { serverUrl, dateExported, exportedByUserEmail, includePasswords } = UsersBackupFileReader.readInfo(fileZip)
    const users = UsersBackupFileReader.readUsers(fileZip)
    return {
      tempFileName,
      info: { serverUrl, dateExported, exportedByUserEmail, includePasswords },
      users: await buildUsersBackupPreviewUsers(users),
    }
  } catch (error) {
    await TempFileManager.deleteJobInputFile({ inputFileId: tempFileName })
    throw error
  } finally {
    fileZip?.close()
  }
}

const startImportJob = ({
  user,
  tempFileName,
  actionsByEmail = {},
  restorePasswordEmails = null,
}: {
  user: ArenaUser
  tempFileName: string
  actionsByEmail?: Record<string, UsersBackupUserAction>
  // when null, all the passwords in the backup are restored
  restorePasswordEmails?: string[] | null
}) => {
  if (!isUuid(tempFileName)) {
    throw new Error(`Invalid file id: ${tempFileName}`)
  }
  const validActions = Object.values(UsersBackupUserAction)
  const invalidAction = Object.values(actionsByEmail).find((action) => !validActions.includes(action))
  if (invalidAction) {
    throw new Error(`Invalid user action: ${invalidAction}`)
  }
  const job = new UsersBackupImportJob({ user, inputFileId: tempFileName, actionsByEmail, restorePasswordEmails })
  JobManager.enqueueJob(job)
  return JobUtils.jobToJSON(job)
}

const cancelImport = async ({ tempFileName }: { tempFileName: string }) => {
  await TempFileManager.deleteJobInputFile({ inputFileId: tempFileName })
}

export const UsersBackupService = {
  startExportJob,
  readImportPreview,
  startImportJob,
  cancelImport,
}
