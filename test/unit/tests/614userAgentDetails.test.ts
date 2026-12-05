import { parseUserAgent } from '@webapp/views/Users/UserEdit/sections/userAgentDetails'

describe('parseUserAgent', () => {
  test('desktop browser', () =>
    expect(
      parseUserAgent(
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.7444.59 Safari/537.36'
      )
    ).toEqual({ browser: 'Chrome 142', operatingSystem: 'Windows 10', device: null }))

  test('mobile browser with device', () =>
    expect(
      parseUserAgent(
        'Mozilla/5.0 (iPhone; CPU iPhone OS 17_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.2 Mobile/15E148 Safari/604.1'
      )
    ).toEqual({ browser: 'Safari 17', operatingSystem: 'iOS 17.2', device: 'Apple iPhone' }))

  test('operating system without version', () =>
    expect(
      parseUserAgent(
        'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36'
      ).operatingSystem
    ).toBe('Linux'))

  test('non browser client', () =>
    expect(parseUserAgent('okhttp/4.12.0')).toEqual({ browser: null, operatingSystem: null, device: null }))
})
