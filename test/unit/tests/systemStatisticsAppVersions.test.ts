import type { UserLatestAppVersion } from '@server/modules/systemDashboard/repository/systemStatisticsRepository'
import { buildAppVersionsStats, buildVersionAdoption } from '@server/modules/systemDashboard/service/appVersionsStats'

const usage = (
  userUuid: string,
  appId: string,
  platform: string,
  appVersion: string,
  lastSeenAt = '2026-12-01T10:00:00.000Z'
): UserLatestAppVersion => ({
  userUuid,
  userName: null,
  userEmail: `${userUuid}@example.org`,
  appId,
  appVersion,
  platform,
  lastSeenAt,
})

describe('buildAppVersionsStats', () => {
  const stats = buildAppVersionsStats([
    usage('u1', 'am', 'android', '3.0.3', '2026-12-05T10:00:00.000Z'),
    usage('u2', 'am', 'android', '3.0.2'),
    usage('u3', 'am', 'android', '2.11.2', '2026-12-02T10:00:00.000Z'),
    usage('u4', 'am', 'android', '2.11.2', '2026-12-04T10:00:00.000Z'),
    usage('u1', 'am', 'ios', '3.0.3'),
    usage('u5', 'am', 'ios', '3.0.3'),
    usage('u6', 'arena', 'web', 'v3.0.5'),
    usage('u7', '', '', ''),
  ])
  const android = stats.appPlatforms.find((group) => group.appId === 'am' && group.platform === 'android')

  test('groups by app and platform, unknown app last', () =>
    expect(stats.appPlatforms.map(({ appId, platform }) => `${appId}|${platform}`)).toEqual([
      'am|android',
      'am|ios',
      'arena|web',
      '|',
    ]))
  test('latest version: the highest one, not the latest in text order', () =>
    expect(android?.latestVersion).toBe('3.0.3'))
  test('versions newest first', () =>
    expect(android?.versions).toEqual([
      { appVersion: '3.0.3', usersCount: 1 },
      { appVersion: '3.0.2', usersCount: 1 },
      { appVersion: '2.11.2', usersCount: 2 },
    ]))
  test('users on latest and outdated', () => {
    expect(android?.latestVersionUsersCount).toBe(1)
    expect(android?.outdatedUsersCount).toBe(3)
  })
  test('unknown app: no latest version, no outdated users', () => {
    const unknown = stats.appPlatforms.find((group) => group.appId === '')
    expect(unknown?.latestVersion).toBeNull()
    expect(unknown?.outdatedUsersCount).toBe(0)
  })
  test('outdated users: most outdated first, then the latest seen', () =>
    expect(stats.outdatedUsers.map(({ userUuid, latestVersion }) => `${userUuid}:${latestVersion}`)).toEqual([
      'u4:3.0.3',
      'u3:3.0.3',
      'u2:3.0.3',
    ]))
  test('mobile users counted once across platforms', () => {
    expect(stats.mobileUsersCount).toBe(5)
    expect(stats.mobileUsersOnLatestVersionCount).toBe(2)
    expect(stats.androidUsersCount).toBe(4)
    expect(stats.iosUsersCount).toBe(2)
  })
})

describe('buildVersionAdoption', () => {
  const adoption = buildVersionAdoption(
    [
      { period: '2026-11-23', appVersion: null, usersCount: 0 },
      { period: '2026-11-30', appVersion: '3.0.2', usersCount: 4 },
      { period: '2026-11-30', appVersion: '2.8.2', usersCount: 1 },
      { period: '2026-11-30', appVersion: '2.10.0', usersCount: 2 },
      { period: '2026-12-07', appVersion: '3.0.3', usersCount: 3 },
    ],
    2
  )
  test('newest versions', () => expect(adoption.versions).toEqual(['3.0.3', '3.0.2']))
  test('weeks without activity included, the other versions counted as older', () =>
    expect(adoption.weeks).toEqual([
      { period: '2026-11-23', usersCountByVersion: { '3.0.3': 0, '3.0.2': 0 }, olderUsersCount: 0 },
      { period: '2026-11-30', usersCountByVersion: { '3.0.3': 0, '3.0.2': 4 }, olderUsersCount: 3 },
      { period: '2026-12-07', usersCountByVersion: { '3.0.3': 3, '3.0.2': 0 }, olderUsersCount: 0 },
    ]))
})
