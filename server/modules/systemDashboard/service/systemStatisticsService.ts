import {
  type SystemStatistics,
  SystemStatisticsConstants,
  type SystemUserAppAccess,
} from '@common/systemDashboard/systemStatisticsTypes'
import * as SystemStatisticsRepository from '../repository/systemStatisticsRepository'

/**
 * Fetches the trends of the active and registered users and the app versions in use.
 */
export const fetchStatistics = async (): Promise<SystemStatistics> => {
  const { activeUsersDays, months } = SystemStatisticsConstants
  const surveyIds = await SystemStatisticsRepository.fetchSurveyIds()
  const [dailyActiveUsers, monthlyActiveUsers, activeUsers, registeredUsersResult, appVersions] = await Promise.all([
    SystemStatisticsRepository.countActiveUsersByPeriod({
      granularity: 'day',
      periodsCount: activeUsersDays,
      surveyIds,
    }),
    SystemStatisticsRepository.countActiveUsersByPeriod({ granularity: 'month', periodsCount: months, surveyIds }),
    SystemStatisticsRepository.countActiveUsers({ daysCount: activeUsersDays, surveyIds }),
    SystemStatisticsRepository.countRegisteredUsersByMonth({ monthsCount: months }),
    SystemStatisticsRepository.countUsersByAppVersion({ daysCount: activeUsersDays }),
  ])
  const { months: registeredUsers, usersWithoutRegistrationDateCount } = registeredUsersResult
  return {
    dailyActiveUsers,
    monthlyActiveUsers,
    activeUsersCount: activeUsers.usersCount,
    activeWebUsersCount: activeUsers.webUsersCount,
    activeMobileUsersCount: activeUsers.mobileUsersCount,
    registeredUsers,
    usersWithoutRegistrationDateCount,
    appVersions,
    activeUsersDays,
    months,
    dateGenerated: new Date().toISOString(),
  }
}

/**
 * Fetches the access of the users to the apps per day, app version and platform.
 */
export const fetchUserAppAccess = (params: {
  offset?: number
  limit?: number | null
  search?: string | null
  sortBy?: string | null
  sortOrder?: string | null
}): Promise<SystemUserAppAccess[]> => SystemStatisticsRepository.fetchUserAppAccess(params)

/**
 * Counts the rows of the app access matching the search.
 */
export const countUserAppAccess = (params: { search?: string | null }): Promise<number> =>
  SystemStatisticsRepository.countUserAppAccess(params)
