import * as nodemailer from 'nodemailer'

import * as ProcessUtils from '@core/processUtils'

import {
  assertRequiredEnvVars,
  assertResolvedFromAddress,
  assertTransportOptionsEnv,
  getTransportServer,
} from './mailerProviderUtils'

const emailService = 'office365'
const authUser = ProcessUtils.ENV.emailAuthUser
const authPass = ProcessUtils.ENV.emailAuthPassword

const defaultTransportOptions = {
  host: 'smtp.office365.com',
  port: '587',
  auth: { user: authUser, pass: authPass },
  // port 587: plain connection upgraded with STARTTLS (required, so that the credentials are never sent in clear)
  secure: false,
  requireTLS: true,
}

const getTransportOptions = () => ProcessUtils.ENV.emailTransportOptions ?? defaultTransportOptions

export const validateEnv = ({ from }) => {
  assertTransportOptionsEnv({ emailService })
  assertResolvedFromAddress({ emailService, from })

  if (!ProcessUtils.ENV.emailTransportOptions) {
    assertRequiredEnvVars({
      emailService,
      variables: [
        ['EMAIL_AUTH_USER', authUser],
        ['EMAIL_AUTH_PASSWORD', authPass],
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
    replyTo: from,
    subject,
    html,
    text,
  })
  return { accepted: info.accepted, rejected: info.rejected }
}
