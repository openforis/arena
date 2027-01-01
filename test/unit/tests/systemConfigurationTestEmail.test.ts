import * as i18nFactory from '@core/i18n/i18nFactory'
import { sendTestEmail } from '@server/modules/systemConfiguration/service/systemConfigurationService'
import { getEmailErrorText } from '@server/modules/systemConfiguration/service/testEmailError'
import { getTransportServer } from '@server/utils/mailer/mailerProviderUtils'

const user: any = { uuid: 'user-1', name: 'Jane Smith' }
const serverUrl = 'https://arena.example.org'
const to = 'john@example.org'

const createDeps = ({ service = 'sendgrid', sendEmail = async () => ({}) }: any = {}): any => ({
  getServiceInfo: () => ({ service, from: null, server: null }),
  sendEmail: jest.fn(sendEmail),
  timeoutMs: 50,
})

describe('System configuration: test email', () => {
  test('sends the email to the specified address', async () => {
    const deps = createDeps()
    expect(await sendTestEmail({ user, to, serverUrl }, deps)).toEqual({ ok: true })
    expect(deps.sendEmail).toHaveBeenCalledWith({
      to,
      msgKey: 'emails:test',
      msgParams: { serverUrl, userName: 'Jane Smith' },
    })
  })

  test.each([undefined, '', 'john', ['john@example.org'], { address: to }])(
    'refuses the invalid address %p',
    async (invalidTo) => {
      const deps = createDeps()
      await expect(sendTestEmail({ user, to: invalidTo, serverUrl }, deps)).rejects.toMatchObject({ statusCode: 400 })
      expect(deps.sendEmail).not.toHaveBeenCalled()
    }
  )

  test('fails when the email service is not configured', async () => {
    const deps = createDeps({ service: null })
    await expect(sendTestEmail({ user, to, serverUrl }, deps)).rejects.toMatchObject({
      key: 'appErrors:emailServiceNotConfigured',
    })
    expect(deps.sendEmail).not.toHaveBeenCalled()
  })

  test('returns the error of the email service', async () => {
    const sendEmail = async () => {
      throw new Error('Invalid login')
    }
    const result = await sendTestEmail({ user, to, serverUrl }, createDeps({ sendEmail }))
    expect(result).toEqual({ ok: false, error: 'Invalid login' })
  })

  test('returns an error when the recipient is rejected', async () => {
    const sendEmail = async () => ({ accepted: [], rejected: [to] })
    const result = await sendTestEmail({ user, to, serverUrl }, createDeps({ sendEmail }))
    expect(result).toEqual({ ok: false, error: `recipient rejected: ${to}` })
  })

  test('does not wait forever for the email service', async () => {
    const sendEmail = () => new Promise(() => {})
    const result = await sendTestEmail({ user, to, serverUrl }, createDeps({ sendEmail }))
    expect(result).toEqual({ ok: false, error: expect.stringContaining('no answer from the email service') })
  })

  test('error text includes the details sent by SendGrid', () => {
    const error = Object.assign(new Error('Forbidden'), {
      response: { body: { errors: [{ message: 'The from address does not match a verified Sender Identity' }] } },
    })
    expect(getEmailErrorText(error)).toBe('Forbidden - The from address does not match a verified Sender Identity')
  })

  test.each([undefined, {}, new Error('')])('error without a message: %p', (error) => {
    expect(getEmailErrorText(error)).toBe('unknown error')
  })

  test('email texts have no unresolved placeholders', async () => {
    const i18n = await i18nFactory.createI18nAsync()
    const params = { serverUrl, userName: 'Jane Smith' }
    const text = `${i18n.t('emails:test.subject', params)} ${i18n.t('emails:test.body', params)}`
    expect(text).toContain('sent by Jane Smith')
    expect(text).not.toMatch(/\{\{|\$t\(|undefined/)
  })
})

describe('Mail server of the transport options', () => {
  test.each([
    [{ host: 'smtp.example.org', port: 465, auth: { user: 'u', pass: 'secret' } }, 'smtp.example.org:465'],
    [{ host: 'smtp.example.org' }, 'smtp.example.org'],
    [{ service: 'gmail', auth: { user: 'u', pass: 'secret' } }, 'gmail'],
    [{ url: 'smtps://u:secret@smtp.example.org' }, null],
    [undefined, null],
  ])('%j => %s', (options, expected) => {
    expect(getTransportServer(options)).toBe(expected)
  })
})
