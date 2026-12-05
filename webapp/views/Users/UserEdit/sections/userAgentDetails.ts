import Bowser from 'bowser'

export type UserAgentDetails = {
  browser: string | null
  operatingSystem: string | null
  device: string | null
}

const joinNonEmpty = (parts: (string | null | undefined)[]): string | null => parts.filter(Boolean).join(' ') || null

// major version only (e.g. "142.0.7444.59" => "142")
const getMajorVersion = (version: string | undefined): string | undefined => version?.split('.')[0]

/**
 * Browser, operating system and device (vendor and model, when known) parsed from a user agent string.
 */
export const parseUserAgent = (userAgent: string): UserAgentDetails => {
  const { browser, os, platform } = Bowser.parse(userAgent)
  return {
    browser: browser.name ? joinNonEmpty([browser.name, getMajorVersion(browser.version)]) : null,
    operatingSystem: os.name ? joinNonEmpty([os.name, os.versionName ?? os.version]) : null,
    device: joinNonEmpty([platform.vendor, platform.model]),
  }
}
