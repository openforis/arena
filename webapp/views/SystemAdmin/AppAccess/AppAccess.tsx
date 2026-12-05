import './AppAccess.scss'

import Table from '@webapp/components/Table'

import { AppAccessHeaderLeft } from './AppAccessHeaderLeft'
import { useAppAccessColumns } from './useAppAccessColumns'

/**
 * Access of the users to the apps per day, app version and platform (sign-ins, session refreshes and connections).
 */
const AppAccess = () => {
  const columns = useAppAccessColumns()
  return (
    <Table
      module="app-access"
      moduleApiUri="/api/admin/app-access"
      className="app-access"
      columns={columns}
      headerLeftComponent={AppAccessHeaderLeft}
      keyExtractor={({ item }) => `${item.userUuid}-${item.date}-${item.appId}-${item.appVersion}-${item.platform}`}
      noItemsLabelKey="systemStatisticsView:appAccess.noActivity"
    />
  )
}

export default AppAccess
