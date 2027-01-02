import { appModules, systemAdminModules } from '@webapp/app/appModules'
import ModuleSwitch from '@webapp/components/ModuleSwitch'
import JobsMonitor from '../JobsMonitor'
import MessageDetails from '../Message/MessageDetails'
import { MessageList } from '../Message/MessageList'
import SystemLogs from '../SystemLogs'

import AppUsage from './AppUsage'
import AuthProviderEdit from './AuthProviders/AuthProviderEdit'
import AuthProvidersList from './AuthProviders/AuthProvidersList'
import SystemConfiguration from './SystemConfiguration'
import SystemDashboard from './SystemDashboard'
import SystemStatistics from './SystemStatistics'

const SystemAdmin = () => (
  <ModuleSwitch
    moduleRoot={appModules.systemAdmin}
    moduleDefault={systemAdminModules.dashboard}
    modules={[
      {
        component: SystemDashboard,
        path: systemAdminModules.dashboard.path,
      },
      {
        component: SystemStatistics,
        path: systemAdminModules.statistics.path,
      },
      {
        component: AppUsage,
        path: systemAdminModules.appUsage.path,
      },
      {
        component: JobsMonitor,
        path: systemAdminModules.jobMonitor.path,
      },
      {
        component: SystemLogs,
        path: systemAdminModules.systemLogs.path,
      },
      {
        component: MessageList,
        path: systemAdminModules.messages.path,
      },
      {
        component: MessageDetails,
        path: `${systemAdminModules.message.path}/:messageUuid/`,
      },
      {
        component: AuthProvidersList,
        path: systemAdminModules.authProviders.path,
      },
      {
        component: AuthProviderEdit,
        path: `${systemAdminModules.authProvider.path}/:providerId/`,
      },
      {
        component: SystemConfiguration,
        path: systemAdminModules.configuration.path,
      },
    ]}
  />
)

export default SystemAdmin
