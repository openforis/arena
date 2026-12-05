import './AppUsage.scss'

import Table from '@webapp/components/Table'

import { AppUsageHeaderLeft } from './AppUsageHeaderLeft'
import { useAppUsageColumns } from './useAppUsageColumns'

/**
 * Use of the apps by the users per day, app version and platform (sign-ins, session refreshes and connections).
 */
const AppUsage = () => {
  const columns = useAppUsageColumns()
  return (
    <Table
      module="app-usage"
      moduleApiUri="/api/admin/app-usage"
      className="app-usage"
      columns={columns}
      headerLeftComponent={AppUsageHeaderLeft}
      keyExtractor={({ item }) => `${item.userUuid}-${item.date}-${item.appId}-${item.appVersion}-${item.platform}`}
      noItemsLabelKey="systemStatisticsView:appUsage.noActivity"
      visibleColumnsSelectionEnabled
    />
  )
}

export default AppUsage
