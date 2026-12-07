import { AppInfos, Versions } from '@openforis/arena-core'

import type {
  SystemStatisticsAppPlatform,
  SystemStatisticsOutdatedUser,
  SystemStatisticsVersionAdoption,
  SystemStatisticsVersionAdoptionWeek,
} from '@common/systemDashboard/systemStatisticsTypes'
import type { UserLatestAppVersion, WeekVersionUsers } from '../repository/systemStatisticsRepository'

const isValidVersion = (version: string): boolean => {
  try {
    Versions.parse(version)
    return true
  } catch {
    return false
  }
}

// newest first; invalid versions last, by name
const compareVersionsDesc = (v1: string, v2: string): number => {
  const valid1 = isValidVersion(v1)
  const valid2 = isValidVersion(v2)
  if (valid1 && valid2) return Versions.compare(v2, v1)
  if (valid1 !== valid2) return valid1 ? -1 : 1
  return v1.localeCompare(v2)
}

const isOutdated = (version: string, latestVersion: string | null): boolean =>
  latestVersion !== null && isValidVersion(version) && Versions.isLessThan(version, latestVersion)

const isMobileApp = (appId: string): boolean => appId !== '' && appId !== AppInfos.appIds.arena

const groupKey = ({ appId, platform }: { appId: string; platform: string }): string => `${appId}|${platform}`

const groupBy = <T>(items: T[], keyFn: (item: T) => string): Map<string, T[]> => {
  const result = new Map<string, T[]>()
  for (const item of items) {
    const key = keyFn(item)
    const group = result.get(key)
    if (group) group.push(item)
    else result.set(key, [item])
  }
  return result
}

const maxString = (values: string[]): string => values.reduce((max, value) => (value > max ? value : max), '')

const toAppPlatform = (usersVersions: UserLatestAppVersion[]): SystemStatisticsAppPlatform => {
  const { appId, platform } = usersVersions[0]
  const versions = [...groupBy(usersVersions, (item) => item.appVersion).entries()]
    .map(([appVersion, items]) => ({ appVersion, usersCount: items.length }))
    .sort((a, b) => compareVersionsDesc(a.appVersion, b.appVersion))
  const latestVersion = versions.map((v) => v.appVersion).find(isValidVersion) ?? null
  const outdatedUsersCount = usersVersions.filter((item) => isOutdated(item.appVersion, latestVersion)).length
  const latestVersionUsersCount = versions.find((v) => v.appVersion === latestVersion)?.usersCount ?? 0
  return {
    appId,
    platform,
    usersCount: usersVersions.length,
    latestVersion,
    latestVersionUsersCount,
    outdatedUsersCount,
    versions,
    lastSeenAt: maxString(usersVersions.map((item) => item.lastSeenAt)),
  }
}

type AppVersionsStats = {
  appPlatforms: SystemStatisticsAppPlatform[]
  outdatedUsers: SystemStatisticsOutdatedUser[]
  mobileUsersCount: number
  mobileUsersOnLatestVersionCount: number
  androidUsersCount: number
  iosUsersCount: number
}

const countDistinctUsers = (items: UserLatestAppVersion[]): number => new Set(items.map((i) => i.userUuid)).size

/**
 * Users of every mobile app and platform (each one with the latest version used), the outdated ones and the mobile users counts.
 */
export const buildAppVersionsStats = (usersLatestVersions: UserLatestAppVersion[]): AppVersionsStats => {
  const groups = [...groupBy(usersLatestVersions, groupKey).values()].map(toAppPlatform)
  const latestVersionByGroup = new Map(groups.map((group) => [groupKey(group), group.latestVersion]))
  // the web app version is the one of the server: only the mobile apps versions vary between users
  const appPlatforms = groups.filter((group) => isMobileApp(group.appId)).sort((a, b) => b.usersCount - a.usersCount)

  const outdatedUsers: SystemStatisticsOutdatedUser[] = usersLatestVersions
    .filter((item) => isOutdated(item.appVersion, latestVersionByGroup.get(groupKey(item)) ?? null))
    .map((item) => ({ ...item, latestVersion: latestVersionByGroup.get(groupKey(item)) as string }))
    // most outdated first, then the latest seen
    .sort((a, b) => -compareVersionsDesc(a.appVersion, b.appVersion) || b.lastSeenAt.localeCompare(a.lastSeenAt))

  const mobileItems = usersLatestVersions.filter((item) => isMobileApp(item.appId))
  const mobileOutdatedUserUuids = new Set(
    outdatedUsers.filter((item) => isMobileApp(item.appId)).map((item) => item.userUuid)
  )
  const mobileUsersCount = countDistinctUsers(mobileItems)
  const mobileUsersOnLatestVersionCount = countDistinctUsers(
    mobileItems.filter(
      (item) =>
        !mobileOutdatedUserUuids.has(item.userUuid) && item.appVersion === latestVersionByGroup.get(groupKey(item))
    )
  )
  return {
    appPlatforms,
    outdatedUsers,
    mobileUsersCount,
    mobileUsersOnLatestVersionCount,
    androidUsersCount: countDistinctUsers(mobileItems.filter((item) => item.platform === 'android')),
    iosUsersCount: countDistinctUsers(mobileItems.filter((item) => item.platform === 'ios')),
  }
}

/**
 * Users per week of the newest versionsCount versions, the other ones counted as older.
 */
export const buildVersionAdoption = (
  weekVersionUsers: WeekVersionUsers[],
  versionsCount: number
): SystemStatisticsVersionAdoption => {
  const allVersions = [
    ...new Set(weekVersionUsers.flatMap(({ appVersion }) => (appVersion === null ? [] : [appVersion]))),
  ].sort(compareVersionsDesc)
  const versions = allVersions.slice(0, versionsCount)
  const versionsSet = new Set(versions)

  const weeks: SystemStatisticsVersionAdoptionWeek[] = []
  for (const [period, items] of groupBy(weekVersionUsers, (item) => item.period)) {
    const usersCountByVersion: Record<string, number> = Object.fromEntries(versions.map((version) => [version, 0]))
    let olderUsersCount = 0
    for (const { appVersion, usersCount } of items) {
      if (appVersion === null) continue
      if (versionsSet.has(appVersion)) usersCountByVersion[appVersion] = usersCount
      else olderUsersCount += usersCount
    }
    weeks.push({ period, usersCountByVersion, olderUsersCount })
  }
  return { versions, weeks }
}
