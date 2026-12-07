import type { IconName } from '@webapp/components/AppIcon'
import { themeColors } from '@webapp/theme/tokens'

export type DashboardAccentKind =
  | 'records'
  | 'contributors'
  | 'storage'
  | 'users'
  | 'activeUsers'
  | 'newUsers'
  | 'countries'
  | 'activeCountries'
  | 'mobileLatestVersion'
  | 'mobilePlatforms'

export type DashboardAccent = {
  color: string
  iconName: IconName
}

const ACCENTS: Record<DashboardAccentKind, DashboardAccent> = {
  records: { color: themeColors.primary, iconName: 'fileDoc' },
  contributors: { color: themeColors.success, iconName: 'users' },
  storage: { color: themeColors.warning, iconName: 'database' },
  users: { color: themeColors.primary, iconName: 'users' },
  activeUsers: { color: themeColors.success, iconName: 'userLocation' },
  newUsers: { color: themeColors.primary, iconName: 'userAdd' },
  countries: { color: themeColors.primary, iconName: 'globeOutlined' },
  activeCountries: { color: themeColors.success, iconName: 'globeOutlined' },
  mobileLatestVersion: { color: themeColors.success, iconName: 'check' },
  mobilePlatforms: { color: themeColors.primary, iconName: 'mobile' },
}

/**
 * Returns the locked accent color and icon for a KPI kind.
 *
 * @param {DashboardAccentKind} kind - KPI accent kind.
 * @returns {DashboardAccent} Accent definition.
 */
export const getDashboardAccent = (kind: DashboardAccentKind): DashboardAccent => ACCENTS[kind]
