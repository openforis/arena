import type { SystemStatisticsVersionUsers } from '@common/systemDashboard/systemStatisticsTypes'
import { Box, TooltipBase } from '@webapp/components/ui'
import { useI18n } from '@webapp/store/system'

import { getVersionColor } from './versionColors'

type VersionMixBarProps = {
  // newest first
  versions: SystemStatisticsVersionUsers[]
  usersCount: number
}

const BAR_HEIGHT_PX = 10

const versionLabel = (appVersion: string): string => appVersion || '-'

/**
 * Stacked bar of the users per version (newest first); the tooltip lists the versions.
 */
export const VersionMixBar = (props: VersionMixBarProps) => {
  const { versions, usersCount } = props
  const i18n = useI18n()

  const tooltip = (
    <>
      {i18n.t('systemStatisticsView:appVersions.usersPerVersion')}
      <Box component="ul" sx={{ m: 0, pl: 2 }}>
        {versions.map(({ appVersion, usersCount: versionUsersCount }) => (
          <li key={appVersion}>{`${versionLabel(appVersion)}: ${versionUsersCount}`}</li>
        ))}
      </Box>
    </>
  )
  return (
    <TooltipBase title={tooltip}>
      <Box
        data-testid="system-statistics-version-mix"
        sx={{
          display: 'flex',
          width: '100%',
          height: `${BAR_HEIGHT_PX}px`,
          borderRadius: `${BAR_HEIGHT_PX / 2}px`,
          overflow: 'hidden',
          // 1px gaps between the segments
          gap: '1px',
        }}
      >
        {versions.map(({ appVersion, usersCount: versionUsersCount }, index) => (
          <Box
            key={appVersion}
            sx={{ flex: `${versionUsersCount / usersCount} 0 0`, bgcolor: getVersionColor(index), minWidth: '2px' }}
          />
        ))}
      </Box>
    </TooltipBase>
  )
}
