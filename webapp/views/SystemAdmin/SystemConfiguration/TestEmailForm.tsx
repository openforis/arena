import './TestEmailForm.scss'

import { type FormEvent, useId, useState } from 'react'

import type { SystemTestEmailResult } from '@common/systemConfiguration/systemConfigurationTypes'
import * as User from '@core/user/user'
import * as Validator from '@core/validation/validator'
import { Alert } from '@webapp/components/Alert'
import { Button } from '@webapp/components/buttons'
import { EmailInput } from '@webapp/components/form'
import { sendTestEmail } from '@webapp/service/api/systemConfiguration'
import { useI18n } from '@webapp/store/system'
import { useUser } from '@webapp/store/user'
import { TestId } from '@webapp/utils/testId'

// recipient kept with the result: the input can change after sending
type Outcome = { to: string; result: SystemTestEmailResult }

const TestEmailOutcome = ({ outcome }: { outcome: Outcome }) => {
  const { to, result } = outcome
  return result.ok ? (
    <Alert
      severity="success"
      testId={TestId.systemConfiguration.testEmailResult}
      text="systemConfigurationView:email.test.sent"
      textParams={{ to }}
    />
  ) : (
    <Alert
      severity="error"
      testId={TestId.systemConfiguration.testEmailResult}
      text="systemConfigurationView:email.test.failed"
      textParams={{ error: (result as { error: string }).error }}
    />
  )
}

/**
 * Sends a test email to the given address (the one of the current user by default) and shows the result.
 */
export const TestEmailForm = () => {
  const i18n = useI18n()
  const user = useUser()
  const inputId = useId()
  const [to, setTo] = useState<string>(User.getEmail(user) ?? '')
  const [sending, setSending] = useState(false)
  const [outcome, setOutcome] = useState<Outcome | null>(null)

  const canSend = !sending && to.length > 0 && Validator.isEmailValueValid(to)

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (!canSend) return
    setSending(true)
    setOutcome(null)
    try {
      setOutcome({ to, result: await sendTestEmail({ to }) })
    } catch {
      // shown by the service errors handler (appErrorsMiddleware)
    } finally {
      setSending(false)
    }
  }

  return (
    <form className="test-email-form" onSubmit={onSubmit}>
      <div className="test-email-form__fields">
        <div className="test-email-form__recipient">
          <label htmlFor={inputId}>{i18n.t('systemConfigurationView:email.test.to')}</label>
          <EmailInput
            id={inputId}
            disabled={sending}
            onChange={setTo}
            testId={TestId.systemConfiguration.testEmailTo}
            value={to}
          />
        </div>
        <Button
          disabled={!canSend}
          iconName="mail"
          label="systemConfigurationView:email.test.send"
          testId={TestId.systemConfiguration.testEmailSend}
          type="submit"
        />
      </div>
      {outcome && <TestEmailOutcome outcome={outcome} />}
    </form>
  )
}
