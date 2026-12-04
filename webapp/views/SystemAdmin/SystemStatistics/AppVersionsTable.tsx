import Box from '@mui/material/Box'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'

import type { SystemStatisticsAppVersion } from '@common/systemDashboard/systemStatisticsTypes'
import { AppInfo } from '@core/app/appInfo'
import * as DateUtils from '@core/dateUtils'
import { useI18n } from '@webapp/store/system'
import { themeColors } from '@webapp/theme/tokens'

type AppVersionsTableProps = {
  appVersions: SystemStatisticsAppVersion[]
}

const numberColumns = ['users', 'logins', 'connections'] as const

/**
 * Users, sign-ins and connections of every app version and platform.
 */
export const AppVersionsTable = (props: AppVersionsTableProps) => {
  const { appVersions } = props
  const i18n = useI18n()

  if (appVersions.length === 0) {
    return (
      <Box sx={{ color: themeColors.onSurfaceVariant, fontSize: '0.9rem' }}>
        {i18n.t('systemStatisticsView:appVersions.noActivity')}
      </Box>
    )
  }
  return (
    <Table size="small" data-testid="system-statistics-app-versions" sx={{ '& th, & td': { px: 1 } }}>
      <TableHead>
        <TableRow>
          <TableCell>{i18n.t('systemStatisticsView:appVersions.app')}</TableCell>
          <TableCell>{i18n.t('systemStatisticsView:appVersions.version')}</TableCell>
          <TableCell>{i18n.t('systemStatisticsView:appVersions.platform')}</TableCell>
          {numberColumns.map((column) => (
            <TableCell key={column} align="right">
              {i18n.t(`systemStatisticsView:appVersions.${column}`)}
            </TableCell>
          ))}
          <TableCell>{i18n.t('systemStatisticsView:appVersions.lastSeen')}</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {appVersions.map((appVersion) => {
          const { appId, appVersion: version, platform } = appVersion
          return (
            <TableRow key={`${appId}-${version}-${platform}`}>
              <TableCell>{appId ? AppInfo.getAppNameById(appId) : '-'}</TableCell>
              <TableCell>{version || '-'}</TableCell>
              <TableCell>{platform || '-'}</TableCell>
              <TableCell align="right">{appVersion.usersCount}</TableCell>
              <TableCell align="right">{appVersion.loginsCount}</TableCell>
              <TableCell align="right">{appVersion.connectionsCount}</TableCell>
              <TableCell>{DateUtils.convertDateTimeFromISOToDisplay(appVersion.lastSeenAt)}</TableCell>
            </TableRow>
          )
        })}
      </TableBody>
    </Table>
  )
}
