import './EmailServiceSection.scss'

import type { SystemEmailConfiguration } from '@common/systemConfiguration/systemConfigurationTypes'
import { Alert } from '@webapp/components/Alert'
import { TestId } from '@webapp/utils/testId'
import { DashboardSection } from '@webapp/views/Dashboard/components/DashboardSection'

import { SettingsList } from './SettingsList'
import { TestEmailForm } from './TestEmailForm'

const serviceNames: Record<string, string> = {
  sendgrid: 'SendGrid',
  office365: 'Microsoft Office 365',
  amazonSES: 'Amazon SES',
}

const settingKeys = ['service', 'server', 'from', 'supportEmail'] as const

/**
 * Settings of the email service, with a form to send a test email.
 */
export const EmailServiceSection = ({ configuration }: { configuration: SystemEmailConfiguration }) => {
  const { service } = configuration
  const values = { ...configuration, service: service ? (serviceNames[service] ?? service) : null }
  const settings = settingKeys.flatMap((key) => (values[key] ? [{ key, value: { text: values[key] } }] : []))

  return (
    <DashboardSection titleKey="systemConfigurationView:email.title">
      {service ? (
        <div className="email-service">
          <SettingsList
            labelPrefix="systemConfigurationView:email"
            settings={settings}
            testId={TestId.systemConfiguration.emailSettings}
          />
          <TestEmailForm />
        </div>
      ) : (
        <Alert
          severity="warning"
          testId={TestId.systemConfiguration.emailNotConfigured}
          text="systemConfigurationView:email.notConfigured"
        />
      )}
    </DashboardSection>
  )
}
