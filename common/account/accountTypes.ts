import type { ArenaAppInfo, ArenaUuid } from '@openforis/arena-core'

// UserSignIn and UserSession of @openforis/arena-server, as received in JSON (dates as ISO strings)

/** Sign-in of the logged-in user (kept for 90 days). */
export type AccountSignIn = {
  id: string
  dateCreated: string
  // id of the external login provider; null for a sign-in with email and password
  authProvider: string | null
  appInfo: ArenaAppInfo | null
  ipAddress: string | null
  // ISO 3166-1 alpha-2 code of the country of the IP address
  country: string | null
  userAgent: string | null
}

/** Open session (active refresh token) of the logged-in user. */
export type AccountSession = {
  uuid: ArenaUuid
  lastActivityAt: string
  expiresAt: string
  appInfo: ArenaAppInfo | null
  ipAddress: string | null
  country: string | null
  userAgent: string | null
}
