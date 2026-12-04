import DescriptionOutlined from '@mui/icons-material/DescriptionOutlined'
import GroupOutlined from '@mui/icons-material/GroupOutlined'
import PersonAddOutlined from '@mui/icons-material/PersonAddOutlined'
import PersonPinCircleOutlined from '@mui/icons-material/PersonPinCircleOutlined'
import PublicOutlined from '@mui/icons-material/PublicOutlined'
import StorageOutlined from '@mui/icons-material/StorageOutlined'
import type { ElementType } from 'react'

import { themeColors } from '@webapp/theme/tokens'

export type DashboardAccentKind =
  'records' | 'contributors' | 'storage' | 'users' | 'activeUsers' | 'newUsers' | 'countries' | 'activeCountries'

export type DashboardAccent = {
  color: string
  Icon: ElementType
}

const ACCENTS: Record<DashboardAccentKind, DashboardAccent> = {
  records: { color: themeColors.primary, Icon: DescriptionOutlined },
  contributors: { color: themeColors.success, Icon: GroupOutlined },
  storage: { color: themeColors.warning, Icon: StorageOutlined },
  users: { color: themeColors.primary, Icon: GroupOutlined },
  activeUsers: { color: themeColors.success, Icon: PersonPinCircleOutlined },
  newUsers: { color: themeColors.primary, Icon: PersonAddOutlined },
  countries: { color: themeColors.primary, Icon: PublicOutlined },
  activeCountries: { color: themeColors.success, Icon: PublicOutlined },
}

/**
 * Returns the locked accent color and icon for a KPI kind.
 *
 * @param {DashboardAccentKind} kind - KPI accent kind.
 * @returns {DashboardAccent} Accent definition.
 */
export const getDashboardAccent = (kind: DashboardAccentKind): DashboardAccent => ACCENTS[kind]
