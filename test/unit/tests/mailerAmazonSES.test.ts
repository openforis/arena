import { getTlsOptions } from '@server/utils/mailer/mailerAmazonSES'

describe('Amazon SES mailer: TLS options', () => {
  test.each([465, 2465])('port %i: TLS from the start', (port) => {
    expect(getTlsOptions(port)).toEqual({ secure: true, requireTLS: false })
  })

  test.each([25, 587, 2587])('port %i: STARTTLS, always required', (port) => {
    expect(getTlsOptions(port)).toEqual({ secure: false, requireTLS: true })
  })
})
