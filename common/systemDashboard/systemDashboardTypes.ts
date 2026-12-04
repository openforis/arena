export const SystemDashboardConstants = {
  // web users: one of their WebSocket connections (an open Arena page) sent a heartbeat (every 30s) in this window
  activeWebUsersWindowMinutes: 2,
  // mobile users: Arena Mobile signed in or refreshed its session (it does it at most once an hour) in this window
  activeMobileUsersWindowMinutes: 60,
} as const

export type SystemDashboardCountryUsers = {
  // ISO 3166-1 alpha-3 code; null for the users without a country
  countryCode: string | null
  usersCount: number
  // active on the web or on mobile (a user active on both is counted once)
  activeUsersCount: number
  activeWebUsersCount: number
  activeMobileUsersCount: number
}

export type SystemDashboardUsersStats = {
  countries: SystemDashboardCountryUsers[]
  activeWebUsersWindowMinutes: number
  activeMobileUsersWindowMinutes: number
  dateGenerated: string
}
