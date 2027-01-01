import type { Page } from '@playwright/test'

import type { SystemTestEmailResult } from '@common/systemConfiguration/systemConfigurationTypes'
import { TestId } from '@webapp/utils/testId'
import { expect, test } from '../fixtures'
import { Urls } from '../helpers/urls'

const testIds = TestId.systemConfiguration

// the API is mocked: the email service depends on the server running the tests, and no real email must be sent
const mockConfiguration = (page: Page, { service }: { service: string | null }) =>
  page.route('**/api/admin/configuration', (route) =>
    route.fulfill({
      json: { email: { service, from: 'arena@example.org', server: null, supportEmail: 'support@example.org' } },
    })
  )

const mockTestEmail = (page: Page, result: SystemTestEmailResult) =>
  page.route('**/api/admin/configuration/email/test', (route) => route.fulfill({ json: result }))

test.describe('System configuration', () => {
  test('sends a test email to the specified address', async ({ page, testUser }) => {
    await mockConfiguration(page, { service: 'sendgrid' })
    await mockTestEmail(page, { ok: true })

    await page.goto(Urls.home)
    await page.getByTestId(TestId.sidebar.module('systemAdmin')).hover()
    await page.getByTestId(TestId.sidebar.moduleBtn('systemConfiguration')).click()
    await expect(page).toHaveURL(Urls.systemConfiguration)
    await expect(page.getByTestId(testIds.emailSettings)).toContainText('SendGrid')
    await expect(page.getByTestId(testIds.emailSettings)).toContainText('arena@example.org')

    const recipient = page.getByTestId(testIds.testEmailTo)
    const sendButton = page.getByTestId(testIds.testEmailSend)
    await expect(recipient).toHaveValue(testUser.email)
    await recipient.fill('not-an-email')
    await expect(sendButton).toBeDisabled()

    await recipient.fill('someone@example.org')
    const request = page.waitForRequest('**/api/admin/configuration/email/test')
    await sendButton.click()
    expect((await request).postDataJSON()).toEqual({ to: 'someone@example.org' })
    await expect(page.getByTestId(testIds.testEmailResult)).toContainText('someone@example.org')
  })

  test('shows the error of the email service', async ({ page }) => {
    await mockConfiguration(page, { service: 'office365' })
    await mockTestEmail(page, { ok: false, error: 'Invalid login: 535 <refused>' })

    await page.goto(Urls.systemConfiguration)
    await page.getByTestId(testIds.testEmailSend).click()
    await expect(page.getByTestId(testIds.testEmailResult)).toContainText('Invalid login: 535 <refused>')
  })

  test('warns when the email service is not configured', async ({ page }) => {
    await mockConfiguration(page, { service: null })

    await page.goto(Urls.systemConfiguration)
    await expect(page.getByTestId(testIds.emailNotConfigured)).toBeVisible()
    await expect(page.getByTestId(testIds.testEmailSend)).toHaveCount(0)
  })
})
