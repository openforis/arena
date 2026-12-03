export default {
  refresh: 'Refresh',
  lastUpdate: 'Updated at {{time}}',
  kpi: {
    totalUsers: 'Registered users',
    activeUsers: 'Active users',
    activeUsersDetail: 'Web: {{webUsersCount}} · Mobile: {{mobileUsersCount}}',
    totalCountries: 'Countries',
    activeCountries: 'Active countries',
  },
  activeUsersInfo:
    'Active users: web users with Arena open right now (connected in the last {{webMinutes}} minutes) and mobile users who connected in the last {{mobileMinutes}} minutes',
  usersWithoutCountry: 'Registered users without a country: {{usersCount}}',
  usersMap: {
    title: 'Users by country',
    legendUsers: 'Registered users',
    legendActiveUsers: 'Active users',
    tooltip:
      '{{country}}: {{usersCount}} users, {{activeUsersCount}} active (web: {{webUsersCount}}, mobile: {{mobileUsersCount}})',
  },
  countriesTable: {
    title: 'Most active countries',
    country: 'Country',
    users: 'Users',
    activeUsers: 'Active',
    activeWebUsers: 'Web',
    activeMobileUsers: 'Mobile',
    noActiveCountries: 'No active users at the moment',
  },
}
