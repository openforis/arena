import { SystemDashboardConstants, type SystemDashboardUsersStats } from '@common/systemDashboard/systemDashboardTypes'
import * as SystemDashboardRepository from '../repository/systemDashboardRepository'

/**
 * Fetches the number of registered and active users per country.
 */
export const fetchUsersStats = async (): Promise<SystemDashboardUsersStats> => {
  const { activeUsersWindowMinutes } = SystemDashboardConstants
  const countries = await SystemDashboardRepository.countUsersByCountry({ activeUsersWindowMinutes })
  return { countries, activeUsersWindowMinutes, dateGenerated: new Date().toISOString() }
}
