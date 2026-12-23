import type { ArenaUuid } from '@openforis/arena-core'

export const SystemStatisticsConstants = {
  // daily active users and app versions in use: the last days, today included
  activeUsersDays: 30,
  // monthly active users and registered users: the last months, the current one included
  months: 12,
  // Arena Mobile version adoption: the last weeks, the current one included
  versionAdoptionWeeks: 26,
  // Arena Mobile version adoption: newest versions shown separately, the others grouped as older
  versionAdoptionVersions: 5,
  // RStudio instances: surveys shown in the table, the most used first
  rStudioSurveysLimit: 100,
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

export type SystemStatisticsVersionUsers = {
  appVersion: string
  usersCount: number
}

// users of an app and platform, each one counted once with the latest version they used
export type SystemStatisticsAppPlatform = {
  // empty: activity recorded without app info (older web app)
  appId: string
  platform: string
  usersCount: number
  // highest version used in the period; null if no valid version
  latestVersion: string | null
  latestVersionUsersCount: number
  outdatedUsersCount: number
  // newest first
  versions: SystemStatisticsVersionUsers[]
  lastSeenAt: string
}

// user whose latest version of an app and platform is older than the latest one in use
export type SystemStatisticsOutdatedUser = {
  userUuid: ArenaUuid
  userName: string | null
  userEmail: string
  appId: string
  platform: string
  appVersion: string
  latestVersion: string
  lastSeenAt: string
}

export type SystemStatisticsVersionAdoptionWeek = {
  // first day of the week (Monday), YYYY-MM-DD
  period: string
  // users by version (among the adoption versions)
  usersCountByVersion: Record<string, number>
  olderUsersCount: number
}

// users of Arena Mobile per week, each one counted once with the latest version used in the week
export type SystemStatisticsVersionAdoption = {
  // newest versions, newest first
  versions: string[]
  weeks: SystemStatisticsVersionAdoptionWeek[]
}

export type SystemStatisticsRStudioMonth = {
  // YYYY-MM
  period: string
  instancesCount: number
}

export type SystemStatisticsRStudioSurvey = {
  surveyId: number
  surveyName: string
  instancesCount: number
  usersCount: number
  lastCreatedAt: string
}

// RStudio instances started in the RStudio pool server (from the activity log of every survey)
export type SystemStatisticsRStudio = {
  // in the last activeUsersDays days
  instancesCount: number
  usersCount: number
  // last months, the current one included
  monthly: SystemStatisticsRStudioMonth[]
  // last months, the most used first
  surveys: SystemStatisticsRStudioSurvey[]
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
  appPlatforms: SystemStatisticsAppPlatform[]
  outdatedUsers: SystemStatisticsOutdatedUser[]
  // Arena Mobile users (any platform) and those on the latest version of their platform
  mobileUsersCount: number
  mobileUsersOnLatestVersionCount: number
  androidUsersCount: number
  iosUsersCount: number
  mobileVersionAdoption: SystemStatisticsVersionAdoption
  // null when the RStudio instances are not written to the activity log
  rStudio: SystemStatisticsRStudio | null
  activeUsersDays: number
  versionAdoptionWeeks: number
  months: number
  dateGenerated: string
}

// one row of the app usage table: use of an app version and platform by a user in a day
export type SystemUserAppUsage = {
  userUuid: ArenaUuid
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
