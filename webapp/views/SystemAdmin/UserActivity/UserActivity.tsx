import './UserActivity.scss'

import Table from '@webapp/components/Table'

import { UserActivityHeaderLeft } from './UserActivityHeaderLeft'
import { useUserActivityColumns } from './useUserActivityColumns'

/**
 * Activity of the users per day, app version and platform (sign-ins, session refreshes and connections).
 */
const UserActivity = () => {
  const columns = useUserActivityColumns()
  return (
    <Table
      module="user-activity"
      moduleApiUri="/api/admin/user-activity"
      className="user-activity"
      columns={columns}
      headerLeftComponent={UserActivityHeaderLeft}
      keyExtractor={({ item }) => `${item.userUuid}-${item.date}-${item.appId}-${item.appVersion}-${item.platform}`}
      noItemsLabelKey="systemStatisticsView:userActivity.noActivity"
    />
  )
}

export default UserActivity
