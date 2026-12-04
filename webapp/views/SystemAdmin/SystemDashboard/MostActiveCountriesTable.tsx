import { useMemo } from 'react'
import type { GridColDef } from '@mui/x-data-grid'

import type { SystemDashboardCountryUsers } from '@common/systemDashboard/systemDashboardTypes'
import { Countries } from '@core/countries'
import { DataGrid } from '@webapp/components/DataGrid'
import { useI18n } from '@webapp/store/system'

type MostActiveCountriesTableProps = {
  countries: SystemDashboardCountryUsers[]
}

const numberColumn = (field: string, headerName: string): GridColDef => ({
  field,
  headerName,
  type: 'number',
  flex: 0.5,
  minWidth: 70,
})

/**
 * Table of the countries with the most active users.
 */
export const MostActiveCountriesTable = (props: MostActiveCountriesTableProps) => {
  const { countries } = props
  const i18n = useI18n()

  const columns = useMemo<GridColDef[]>(
    () => [
      {
        field: 'countryCode',
        headerName: i18n.t('systemDashboardView:countriesTable.country'),
        flex: 1,
        minWidth: 120,
        valueGetter: (code: string) => Countries.getCountryName({ code }),
      },
      numberColumn('activeUsersCount', i18n.t('systemDashboardView:countriesTable.activeUsers')),
      numberColumn('activeWebUsersCount', i18n.t('systemDashboardView:countriesTable.activeWebUsers')),
      numberColumn('activeMobileUsersCount', i18n.t('systemDashboardView:countriesTable.activeMobileUsers')),
      numberColumn('usersCount', i18n.t('systemDashboardView:countriesTable.users')),
    ],
    [i18n]
  )

  if (countries.length === 0) {
    return (
      <div className="system-admin-page__empty">{i18n.t('systemDashboardView:countriesTable.noActiveCountries')}</div>
    )
  }
  return (
    <div data-testid="system-dashboard-active-countries">
      <DataGrid
        autoHeight
        columns={columns}
        density="compact"
        getRowId={(row: SystemDashboardCountryUsers) => row.countryCode as string}
        hideFooter
        rows={countries}
      />
    </div>
  )
}
