export default {
  refresh: '更新',
  lastUpdate: '{{time}} に更新',
  kpi: {
    totalUsers: '登録ユーザー',
    activeUsers: 'アクティブユーザー',
    activeUsersDetail: 'Web: {{webUsersCount}} · モバイル: {{mobileUsersCount}}',
    totalCountries: '国',
    activeCountries: 'アクティブな国',
  },
  activeUsersInfo:
    'アクティブユーザー: 現在 Arena を開いている Web ユーザー (過去 {{webMinutes}} 分以内に接続) と、過去 {{mobileMinutes}} 分以内に接続したモバイルユーザー',
  usersWithoutCountry: '国が未設定の登録ユーザー: {{usersCount}}',
  usersMap: {
    title: '国別ユーザー',
    legendUsers: '登録ユーザー',
    legendActiveUsers: 'アクティブユーザー',
    tooltip:
      '{{country}}: ユーザー {{usersCount}} 人、アクティブ {{activeUsersCount}} 人 (Web: {{webUsersCount}}、モバイル: {{mobileUsersCount}})',
  },
  countriesTable: {
    title: '最もアクティブな国',
    country: '国',
    users: 'ユーザー',
    activeUsers: 'アクティブ',
    activeWebUsers: 'Web',
    activeMobileUsers: 'モバイル',
    noActiveCountries: '現在アクティブなユーザーはいません',
  },
}
