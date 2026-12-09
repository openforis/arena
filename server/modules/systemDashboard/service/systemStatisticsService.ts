import { AppInfos } from '@openforis/arena-core'

import * as ActivityLog from '@common/activityLog/activityLog'
import * as ActivityLogCategories from '@common/activityLog/activityLogCategories'
import {
  type SystemStatistics,
  SystemStatisticsConstants,
  type SystemUserAppUsage,
} from '@common/systemDashboard/systemStatisticsTypes'
import * as ProcessUtils from '@core/processUtils'
import * as SystemStatisticsRepository from '../repository/systemStatisticsRepository'

import { buildAppVersionsStats, buildVersionAdoption } from './appVersionsStats'

const isRStudioInstanceCreateLogged = (): boolean =>
  ActivityLogCategories.isActivityTypeLogged({
    activityType: ActivityLog.type.rStudioInstanceCreate,
    disabled: ProcessUtils.ENV.activityLogDisabled,
    categories: ProcessUtils.ENV.activityLogCategories,
  })

/**
 * Fetches the trends of the active and registered users, the app versions in use, the Arena Mobile version adoption
 * and the RStudio instances created (when logged in the activity log).
 */
export const fetchStatistics = async (): Promise<SystemStatistics> => {
  const { activeUsersDays, months, versionAdoptionWeeks, versionAdoptionVersions, rStudioSurveysLimit } =
    SystemStatisticsConstants
  const surveyIds = await SystemStatisticsRepository.fetchSurveyIds()
  const [
    dailyActiveUsers,
    monthlyActiveUsers,
    activeUsers,
    registeredUsersResult,
    usersLatestAppVersions,
    mobileWeekVersionUsers,
    rStudio,
  ] = await Promise.all([
    SystemStatisticsRepository.countActiveUsersByPeriod({
      granularity: 'day',
      periodsCount: activeUsersDays,
      surveyIds,
    }),
    SystemStatisticsRepository.countActiveUsersByPeriod({ granularity: 'month', periodsCount: months, surveyIds }),
    SystemStatisticsRepository.countActiveUsers({ daysCount: activeUsersDays, surveyIds }),
    SystemStatisticsRepository.countRegisteredUsersByMonth({ monthsCount: months }),
    SystemStatisticsRepository.fetchUsersLatestAppVersions({ daysCount: activeUsersDays }),
    SystemStatisticsRepository.countUsersByWeekAndVersion({
      appId: AppInfos.appIds.arenaMobile,
      weeksCount: versionAdoptionWeeks,
    }),
    isRStudioInstanceCreateLogged()
      ? SystemStatisticsRepository.fetchRStudioStatistics({
          daysCount: activeUsersDays,
          monthsCount: months,
          surveysLimit: rStudioSurveysLimit,
          surveyIds,
        })
      : null,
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
    ...buildAppVersionsStats(usersLatestAppVersions),
    mobileVersionAdoption: buildVersionAdoption(mobileWeekVersionUsers, versionAdoptionVersions),
    rStudio,
    activeUsersDays,
    months,
    versionAdoptionWeeks,
    dateGenerated: new Date().toISOString(),
  }
}

/**
 * Fetches the use of the apps by the users per day, app version and platform.
 */
export const fetchUserAppUsage = (params: {
  offset?: number
  limit?: number | null
  search?: string | null
  sortBy?: string | null
  sortOrder?: string | null
}): Promise<SystemUserAppUsage[]> => SystemStatisticsRepository.fetchUserAppUsage(params)

/**
 * Counts the rows of the app usage matching the search.
 */
export const countUserAppUsage = (params: { search?: string | null }): Promise<number> =>
  SystemStatisticsRepository.countUserAppUsage(params)
