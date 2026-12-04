import type { SystemDashboardCountryUsers } from '@common/systemDashboard/systemDashboardTypes'

export type SystemDashboardSummary = {
  totalUsers: number
  activeUsers: number
  activeWebUsers: number
  activeMobileUsers: number
  totalCountries: number
  activeCountries: number
  usersWithoutCountry: number
}

/**
 * Computes the dashboard KPIs from the users counts per country.
 */
export const summarizeUsersByCountry = (countries: SystemDashboardCountryUsers[]): SystemDashboardSummary => {
  const summary: SystemDashboardSummary = {
    totalUsers: 0,
    activeUsers: 0,
    activeWebUsers: 0,
    activeMobileUsers: 0,
    totalCountries: 0,
    activeCountries: 0,
    usersWithoutCountry: 0,
  }
  for (const country of countries) {
    const { countryCode, usersCount, activeUsersCount } = country
    summary.totalUsers += usersCount
    summary.activeUsers += activeUsersCount
    summary.activeWebUsers += country.activeWebUsersCount
    summary.activeMobileUsers += country.activeMobileUsersCount
    if (countryCode) {
      summary.totalCountries += 1
      if (activeUsersCount > 0) summary.activeCountries += 1
    } else {
      summary.usersWithoutCountry += usersCount
    }
  }
  return summary
}

/**
 * Returns the countries with active users, most active first (ties broken by registered users).
 */
export const getMostActiveCountries = (
  countries: SystemDashboardCountryUsers[],
  limit = 10
): SystemDashboardCountryUsers[] =>
  countries
    .filter((country) => country.countryCode && country.activeUsersCount > 0)
    .sort((a, b) => b.activeUsersCount - a.activeUsersCount || b.usersCount - a.usersCount)
    .slice(0, limit)
