import Box from '@mui/material/Box'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'

import type { SystemDashboardCountryUsers } from '@common/systemDashboard/systemDashboardTypes'
import { Countries } from '@core/countries'
import { useI18n } from '@webapp/store/system'
import { themeColors } from '@webapp/theme/tokens'

type MostActiveCountriesTableProps = {
  countries: SystemDashboardCountryUsers[]
}

/**
 * Table of the countries with the most active users.
 */
export const MostActiveCountriesTable = (props: MostActiveCountriesTableProps) => {
  const { countries } = props
  const i18n = useI18n()

  if (countries.length === 0) {
    return (
      <Box sx={{ color: themeColors.onSurfaceVariant, fontSize: '0.9rem' }}>
        {i18n.t('systemDashboardView:countriesTable.noActiveCountries')}
      </Box>
    )
  }
  return (
    <Table size="small" data-testid="system-dashboard-active-countries" sx={{ '& th, & td': { px: 1 } }}>
      <TableHead>
        <TableRow>
          <TableCell>{i18n.t('systemDashboardView:countriesTable.country')}</TableCell>
          <TableCell align="right">{i18n.t('systemDashboardView:countriesTable.activeUsers')}</TableCell>
          <TableCell align="right">{i18n.t('systemDashboardView:countriesTable.activeWebUsers')}</TableCell>
          <TableCell align="right">{i18n.t('systemDashboardView:countriesTable.activeMobileUsers')}</TableCell>
          <TableCell align="right">{i18n.t('systemDashboardView:countriesTable.users')}</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {countries.map(({ countryCode, usersCount, activeUsersCount, activeWebUsersCount, activeMobileUsersCount }) => (
          <TableRow key={countryCode}>
            <TableCell>{Countries.getCountryName({ code: countryCode as string })}</TableCell>
            <TableCell align="right">{activeUsersCount}</TableCell>
            <TableCell align="right">{activeWebUsersCount}</TableCell>
            <TableCell align="right">{activeMobileUsersCount}</TableCell>
            <TableCell align="right">{usersCount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
