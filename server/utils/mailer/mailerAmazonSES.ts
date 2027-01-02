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

// SES ports expecting a plain connection upgraded with STARTTLS; the other ones (465, 2465) use TLS from the start
const startTlsPorts = new Set([25, 587, 2587])

/**
 * TLS options for a port of Amazon SES; the connection is always encrypted before sending the credentials.
 */
export const getTlsOptions = (port: number): { secure: boolean; requireTLS: boolean } => {
  const startTls = startTlsPorts.has(port)
  return { secure: !startTls, requireTLS: startTls }
}

const defaultTransportOptions = {
  host: ProcessUtils.ENV.emailAmazonSESHost,
  port: ProcessUtils.ENV.emailAmazonSESPort,
  auth: { user: authUser, pass: authPass },
  ...getTlsOptions(ProcessUtils.ENV.emailAmazonSESPort),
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
