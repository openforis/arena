import '../SystemAdminPage.scss'
import './SystemConfiguration.scss'

import { Alert } from '@webapp/components/Alert'
import LoadingBar from '@webapp/components/LoadingBar'
import { fetchSystemConfiguration } from '@webapp/service/api/systemConfiguration'
import { useI18n } from '@webapp/store/system'
import { TestId } from '@webapp/utils/testId'
import { DashboardSection } from '@webapp/views/Dashboard/components/DashboardSection'
import { useReloadableData } from '../useReloadableData'

import { EmailServiceSection } from './EmailServiceSection'
import { FileStorageTest } from './FileStorageTest'
import { SettingsList } from './SettingsList'
import { getSectionSettings, settingsSectionKeys } from './systemSettings'

/**
 * System admin page showing the configuration of the server, one section per service or area.
 */
export const SystemConfiguration = () => {
  const i18n = useI18n()
  const { data: configuration, loadFailed } = useReloadableData(fetchSystemConfiguration)

  if (!configuration) return loadFailed ? null : <LoadingBar />

  return (
    <div className="system-admin-page" data-testid="system-configuration">
      <div className="system-admin-page__info">{i18n.t('systemConfigurationView:info')}</div>
      {configuration.security.adminPasswordSet && (
        <Alert
          severity="warning"
          testId={TestId.systemConfiguration.adminPasswordWarning}
          text="systemConfigurationView:adminPasswordWarning"
        />
      )}
      <EmailServiceSection configuration={configuration.email} />
      <div className="system-configuration__sections">
        {settingsSectionKeys.map((sectionKey) => (
          <DashboardSection key={sectionKey} titleKey={`systemConfigurationView:${sectionKey}.title`}>
            <SettingsList
              labelPrefix={`systemConfigurationView:${sectionKey}`}
              settings={getSectionSettings(sectionKey, configuration)}
              testId={TestId.systemConfiguration.settings(sectionKey)}
            />
            {sectionKey === 'fileStorage' && configuration.fileStorage.type !== 'db' && <FileStorageTest />}
          </DashboardSection>
        ))}
      </div>
    </div>
  )
}
