import type { ArenaUser } from '@openforis/arena-core'
import { ProcessEnv } from '@openforis/arena-server'

import type { SystemConfiguration, SystemTestEmailResult } from '@common/systemConfiguration/systemConfigurationTypes'
import * as ProcessUtils from '@core/processUtils'
import SystemError, { StatusCodes } from '@core/systemError'
import * as User from '@core/user/user'
import * as Validator from '@core/validation/validator'
import * as Log from '@server/log/log'
import { getFileContentStorageType } from '@server/modules/file/manager/fileManagerCommon'
import * as Mailer from '@server/utils/mailer'
import * as SystemConfigurationRepository from '../repository/systemConfigurationRepository'

import { getServerSettings } from './serverSettings'
import { getEmailErrorText } from './testEmailError'

const logger = Log.getLogger('SystemConfigurationService')

// shorter than the connection timeout of the SMTP client (2 minutes), e.g. when a firewall blocks the port
const testEmailTimeoutMs = 30000

/**
 * Settings of the server shown to the system admins (without any credentials).
 */
export const fetchConfiguration = async (): Promise<SystemConfiguration> => ({
  email: { ...Mailer.getServiceInfo(), supportEmail: ProcessUtils.ENV.supportEmail || null },
  ...getServerSettings({
    env: ProcessUtils.ENV,
    serverEnv: ProcessEnv,
    fileStorageType: getFileContentStorageType(),
    databaseInfo: await SystemConfigurationRepository.fetchDatabaseInfo(),
  }),
})

const withTimeout = async <T>(promise: Promise<T>, timeoutMs: number): Promise<T> => {
  let timeoutId: NodeJS.Timeout | undefined
  const timeout = new Promise<never>((_resolve, reject) => {
    timeoutId = setTimeout(
      () => reject(new Error(`no answer from the email service in ${timeoutMs / 1000} seconds`)),
      timeoutMs
    )
  })
  try {
    return await Promise.race([promise, timeout])
  } finally {
    clearTimeout(timeoutId)
  }
}

type TestEmailDeps = {
  getServiceInfo: typeof Mailer.getServiceInfo
  sendEmail: typeof Mailer.sendEmail
  timeoutMs: number
}

const defaultDeps: TestEmailDeps = {
  getServiceInfo: Mailer.getServiceInfo,
  sendEmail: Mailer.sendEmail,
  timeoutMs: testEmailTimeoutMs,
}

/**
 * Sends a test email; an error of the email service is returned, to be shown to the system admin.
 */
export const sendTestEmail = async (
  { user, to, serverUrl }: { user: ArenaUser; to: unknown; serverUrl: string },
  { getServiceInfo, sendEmail, timeoutMs }: TestEmailDeps = defaultDeps
): Promise<SystemTestEmailResult> => {
  if (typeof to !== 'string' || !to || !Validator.isEmailValueValid(to)) {
    throw new SystemError('validationErrors:user.emailInvalid', undefined, StatusCodes.BAD_REQUEST)
  }
  if (!getServiceInfo().service) {
    throw new SystemError('appErrors:emailServiceNotConfigured', undefined, StatusCodes.CONFLICT)
  }
  logger.info(`test email requested by user ${User.getUuid(user)}`)
  try {
    const { rejected } = await withTimeout(
      sendEmail({ to, msgKey: 'emails:test', msgParams: { serverUrl, userName: User.getName(user) } }),
      timeoutMs
    )
    return rejected?.length ? { ok: false, error: `recipient rejected: ${to}` } : { ok: true }
  } catch (error) {
    const errorText = getEmailErrorText(error)
    logger.error(`test email not sent: ${errorText}`)
    return { ok: false, error: errorText }
  }
}
