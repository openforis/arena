import { themeColors } from '@webapp/theme/tokens'

// from the newest version (success) to the older ones (error): the older, the more attention it needs
const colorsByRank = [
  themeColors.success,
  themeColors.primary,
  themeColors.onPrimaryContainer,
  themeColors.secondary,
  themeColors.warning,
]

/**
 * Color of the older versions (beyond the ranked ones).
 */
export const olderVersionsColor = themeColors.error

/**
 * Color of a version from its rank (0 = newest).
 */
export const getVersionColor = (rank: number): string => colorsByRank[rank] ?? olderVersionsColor
