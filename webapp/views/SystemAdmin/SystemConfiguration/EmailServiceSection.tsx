import './EmailServiceSection.scss'

import { Fragment } from 'react'

import type { SystemEmailConfiguration } from '@common/systemConfiguration/systemConfigurationTypes'
import { Alert } from '@webapp/components/Alert'
import { useI18n } from '@webapp/store/system'
import { TestId } from '@webapp/utils/testId'
import { DashboardSection } from '@webapp/views/Dashboard/components/DashboardSection'

import { TestEmailForm } from './TestEmailForm'

const serviceNames: Record<string, string> = {
  sendgrid: 'SendGrid',
  office365: 'Microsoft Office 365',
  amazonSES: 'Amazon SES',
}

const settings = ['service', 'server', 'from', 'supportEmail'] as const

/**
 * Settings of the email service, with a form to send a test email.
 */
export const EmailServiceSection = ({ configuration }: { configuration: SystemEmailConfiguration }) => {
  const i18n = useI18n()
  const { service } = configuration
  const values = { ...configuration, service: service ? (serviceNames[service] ?? service) : null }

  return (
    <DashboardSection titleKey="systemConfigurationView:email.title">
      {service ? (
        <>
          <div className="system-admin-page__info">{i18n.t('systemConfigurationView:email.info')}</div>
          <dl className="email-service__settings" data-testid={TestId.systemConfiguration.emailSettings}>
            {settings.map(
              (setting) =>
                values[setting] && (
                  <Fragment key={setting}>
                    <dt>{i18n.t(`systemConfigurationView:email.${setting}`)}</dt>
                    <dd>{values[setting]}</dd>
                  </Fragment>
                )
            )}
          </dl>
          <TestEmailForm />
        </>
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
