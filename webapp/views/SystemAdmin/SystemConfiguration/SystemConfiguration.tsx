import '../SystemAdminPage.scss'

import LoadingBar from '@webapp/components/LoadingBar'
import { fetchSystemConfiguration } from '@webapp/service/api/systemConfiguration'
import { useReloadableData } from '../useReloadableData'

import { EmailServiceSection } from './EmailServiceSection'

/**
 * System admin page showing the configuration of the server, one section per service.
 */
export const SystemConfiguration = () => {
  const { data: configuration, loadFailed } = useReloadableData(fetchSystemConfiguration)

  if (!configuration) return loadFailed ? null : <LoadingBar />

  return (
    <div className="system-admin-page" data-testid="system-configuration">
      <EmailServiceSection configuration={configuration.email} />
    </div>
  )
}
