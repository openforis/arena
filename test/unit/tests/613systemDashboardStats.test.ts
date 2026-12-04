import type { SystemDashboardCountryUsers } from '@common/systemDashboard/systemDashboardTypes'
import {
  getMostActiveCountries,
  summarizeUsersByCountry,
} from '@webapp/views/SystemAdmin/SystemDashboard/systemDashboardStats'

const countries: SystemDashboardCountryUsers[] = [
  { countryCode: 'ITA', usersCount: 10, activeUsersCount: 2, activeWebUsersCount: 2, activeMobileUsersCount: 1 },
  { countryCode: 'KEN', usersCount: 4, activeUsersCount: 2, activeWebUsersCount: 0, activeMobileUsersCount: 2 },
  { countryCode: 'BRA', usersCount: 7, activeUsersCount: 0, activeWebUsersCount: 0, activeMobileUsersCount: 0 },
  { countryCode: null, usersCount: 5, activeUsersCount: 1, activeWebUsersCount: 1, activeMobileUsersCount: 0 },
]

describe('System dashboard stats (613)', () => {
  test('KPIs: users without country count as users but not as countries; web and mobile counted separately', () => {
    expect(summarizeUsersByCountry(countries)).toEqual({
      totalUsers: 26,
      activeUsers: 5,
      activeWebUsers: 3,
      activeMobileUsers: 3,
      totalCountries: 3,
      activeCountries: 2,
      usersWithoutCountry: 5,
    })
  })

  test('most active countries: only countries with active users, ties broken by registered users', () => {
    expect(getMostActiveCountries(countries).map((c) => c.countryCode)).toEqual(['ITA', 'KEN'])
    expect(getMostActiveCountries(countries, 1).map((c) => c.countryCode)).toEqual(['ITA'])
  })

  test('no users', () => {
    expect(summarizeUsersByCountry([]).totalUsers).toBe(0)
    expect(getMostActiveCountries([])).toEqual([])
  })
})
