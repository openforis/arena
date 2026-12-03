export const SystemDashboardConstants = {
  // a user is active when one of their WebSocket connections (an open Arena page) sent a heartbeat (every 30s) in this window
  activeUsersWindowMinutes: 2,
} as const

export type SystemDashboardCountryUsers = {
  // ISO 3166-1 alpha-3 code; null for the users without a country
  countryCode: string | null
  usersCount: number
  activeUsersCount: number
}

export type SystemDashboardUsersStats = {
  countries: SystemDashboardCountryUsers[]
  activeUsersWindowMinutes: number
  dateGenerated: string
}
