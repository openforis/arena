import * as nodemailer from 'nodemailer'

import * as ProcessUtils from '@core/processUtils'

import {
  assertNumericEnvVar,
  assertRequiredEnvVars,
  assertResolvedFromAddress,
  assertTransportOptionsEnv,
  getTransportServer,
} from './mailerProviderUtils'

const emailService = 'amazonSES'
const authUser = ProcessUtils.ENV.emailAuthUser
const authPass = ProcessUtils.ENV.emailAuthPassword

const defaultTransportOptions = {
  host: ProcessUtils.ENV.emailAmazonSESHost,
  port: ProcessUtils.ENV.emailAmazonSESPort,
  auth: { user: authUser, pass: authPass },
  secure: true,
}

const getTransportOptions = () => ProcessUtils.ENV.emailTransportOptions ?? defaultTransportOptions

export const validateEnv = ({ from }) => {
  assertTransportOptionsEnv({ emailService })
  assertResolvedFromAddress({ emailService, from })
  assertNumericEnvVar({ emailService, variableName: 'EMAIL_AMAZON_SES_PORT' })

  if (!ProcessUtils.ENV.emailTransportOptions) {
    assertRequiredEnvVars({
      emailService,
      variables: [
        ['EMAIL_AUTH_USER', authUser],
        ['EMAIL_AUTH_PASSWORD', authPass],
        ['EMAIL_AMAZON_SES_HOST', ProcessUtils.ENV.emailAmazonSESHost],
      ],
    })
  }
}

export const logTransportOptionsType = () => (ProcessUtils.ENV.emailTransportOptions ? 'custom' : 'default')

export const getServer = () => getTransportServer(getTransportOptions())

export const sendEmail = async ({ to = null, bcc = null, from, subject, html, text = null }) => {
  // custom transport options are set by the server administrator
  const transporter = nodemailer.createTransport(getTransportOptions()) // NOSONAR

  const info = await transporter.sendMail({
    from,
    to,
    bcc,
    subject,
    html,
    text,
  })
  return { accepted: info.accepted, rejected: info.rejected }
}
