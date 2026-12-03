import { SystemDashboardConstants, type SystemDashboardUsersStats } from '@common/systemDashboard/systemDashboardTypes'
import * as SystemDashboardRepository from '../repository/systemDashboardRepository'

/**
 * Fetches the number of registered and active (web and mobile) users per country.
 */
export const fetchUsersStats = async (): Promise<SystemDashboardUsersStats> => {
  const { activeWebUsersWindowMinutes, activeMobileUsersWindowMinutes } = SystemDashboardConstants
  const countries = await SystemDashboardRepository.countUsersByCountry({
    activeWebUsersWindowMinutes,
    activeMobileUsersWindowMinutes,
  })
  return {
    countries,
    activeWebUsersWindowMinutes,
    activeMobileUsersWindowMinutes,
    dateGenerated: new Date().toISOString(),
  }
}
