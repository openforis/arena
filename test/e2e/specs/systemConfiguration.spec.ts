import type { Page } from '@playwright/test'

import type {
  SystemConfiguration,
  SystemFileStorageTestResult,
  SystemTestEmailResult,
} from '@common/systemConfiguration/systemConfigurationTypes'
import { TestId } from '@webapp/utils/testId'
import { expect, test } from '../fixtures'
import { Urls } from '../helpers/urls'

const testIds = TestId.systemConfiguration

// the API is mocked: the email service depends on the server running the tests, and no real email must be sent
const settings: Omit<SystemConfiguration, 'email'> = {
  fileStorage: { type: 's3Bucket', location: 'arena-files', s3Region: 'eu-west-1', uploadLimitBytes: 1024 ** 3 },
  externalServices: { rStudioUrl: null, whisp: true, planetMaps: false },
  security: {
    publicUrl: 'https://arena.example.org',
    https: true,
    accessRequests: true,
    selfRegistration: false,
    reCaptcha: true,
    loginRateLimit: true,
    guestRateLimit: true,
    adminPasswordSet: false,
  },
  ai: {
    enabled: true,
    defaultProvider: 'openai',
    defaultModel: 'example-model',
    dailyCallLimit: 50,
    dailyCharLimit: null,
    userKeys: true,
  },
  system: {
    arenaVersion: '1.0.0',
    nodeVersion: '24.0.0',
    postgresVersion: '16.1',
    postGisVersion: '3.4',
    databaseSizeBytes: 5 * 1024 ** 2,
    jobQueueConcurrency: 3,
    activityLog: true,
    activityLogCategories: [],
  },
}

const mockConfiguration = (
  page: Page,
  { service, adminPasswordSet = false }: { service: string | null; adminPasswordSet?: boolean }
) =>
  page.route('**/api/admin/configuration', (route) =>
    route.fulfill({
      json: {
        ...settings,
        security: { ...settings.security, adminPasswordSet },
        email: { service, from: 'arena@example.org', server: null, supportEmail: 'support@example.org' },
      },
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

  test('shows the settings of the server', async ({ page }) => {
    await mockConfiguration(page, { service: 'sendgrid' })

    await page.goto(Urls.systemConfiguration)
    await expect(page.getByTestId(testIds.settings('fileStorage'))).toContainText('arena-files')
    await expect(page.getByTestId(testIds.settings('fileStorage'))).toContainText('1.0 GiB')
    await expect(page.getByTestId(testIds.settings('externalServices'))).toContainText('Not set')
    await expect(page.getByTestId(testIds.settings('security'))).toContainText('https://arena.example.org')
    await expect(page.getByTestId(testIds.settings('ai'))).toContainText('Unlimited')
    await expect(page.getByTestId(testIds.settings('system'))).toContainText('5.0 MiB')
    await expect(page.getByTestId(testIds.adminPasswordWarning)).toHaveCount(0)
  })

  test('warns when the password of the first administrator is still set', async ({ page }) => {
    await mockConfiguration(page, { service: 'sendgrid', adminPasswordSet: true })

    await page.goto(Urls.systemConfiguration)
    await expect(page.getByTestId(testIds.adminPasswordWarning)).toBeVisible()
  })

  test('tests the file storage and shows the step that failed', async ({ page }) => {
    const mockResult = (result: SystemFileStorageTestResult) =>
      page.route('**/api/admin/configuration/file-storage/test', (route) => route.fulfill({ json: result }))
    const testButton = page.getByTestId(testIds.fileStorageTest)
    const testResult = page.getByTestId(testIds.fileStorageTestResult)
    await mockConfiguration(page, { service: 'sendgrid' })

    await page.goto(Urls.systemConfiguration)
    await mockResult({ ok: true })
    await testButton.click()
    await expect(testResult).toContainText('written, read and deleted')

    await mockResult({ ok: false, step: 'read', error: 'AccessDenied: Access Denied' })
    await testButton.click()
    await expect(testResult).toContainText('not read: AccessDenied: Access Denied')
  })
})
