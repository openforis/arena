import {
  getMostActiveCountries,
  summarizeUsersByCountry,
} from '@webapp/views/SystemAdmin/SystemDashboard/systemDashboardStats'

const countries = [
  { countryCode: 'ITA', usersCount: 10, activeUsersCount: 2 },
  { countryCode: 'KEN', usersCount: 4, activeUsersCount: 2 },
  { countryCode: 'BRA', usersCount: 7, activeUsersCount: 0 },
  { countryCode: null, usersCount: 5, activeUsersCount: 1 },
]

describe('System dashboard stats (613)', () => {
  test('KPIs: users without country count as users but not as countries', () => {
    expect(summarizeUsersByCountry(countries)).toEqual({
      totalUsers: 26,
      activeUsers: 5,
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
