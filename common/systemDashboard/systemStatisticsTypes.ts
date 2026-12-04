export const SystemStatisticsConstants = {
  // daily active users and app versions in use: the last days, today included
  activeUsersDays: 30,
  // monthly active users and registered users: the last months, the current one included
  months: 12,
} as const

export type SystemStatisticsActiveUsers = {
  // YYYY-MM-DD (days) or YYYY-MM (months)
  period: string
  usersCount: number
}

export type SystemStatisticsRegisteredUsers = {
  // YYYY-MM
  period: string
  // registered at the end of the month
  usersCount: number
  newUsersCount: number
}

export type SystemStatisticsAppVersion = {
  appId: string
  appVersion: string
  platform: string
  usersCount: number
  loginsCount: number
  connectionsCount: number
  lastSeenAt: string
}

export type SystemStatistics = {
  dailyActiveUsers: SystemStatisticsActiveUsers[]
  monthlyActiveUsers: SystemStatisticsActiveUsers[]
  // active in the last activeUsersDays days
  activeUsersCount: number
  activeWebUsersCount: number
  activeMobileUsersCount: number
  registeredUsers: SystemStatisticsRegisteredUsers[]
  // registered users without a registration date (counted from the first month)
  usersWithoutRegistrationDateCount: number
  appVersions: SystemStatisticsAppVersion[]
  activeUsersDays: number
  months: number
  dateGenerated: string
}

// one row of the user activity table: activity of a user in a day with an app version and platform
export type SystemUserActivity = {
  userUuid: string
  userName: string | null
  userEmail: string
  date: string
  appId: string
  appVersion: string
  platform: string
  loginsCount: number
  refreshesCount: number
  connectionsCount: number
  firstSeenAt: string
  lastSeenAt: string
  userAgent: string | null
}
