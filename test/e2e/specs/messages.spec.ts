import type { ArenaUuid } from '@openforis/arena-core'

import { TestId } from '@webapp/utils/testId'
import { expect, test } from '../fixtures'
import { waitForJobEnd } from '../helpers/publish'
import { Urls } from '../helpers/urls'

test.describe('Messages', () => {
  let messageUuid: ArenaUuid | null = null

  test.afterEach(async ({ api }) => {
    if (messageUuid) await api.deleteMessageIfExists(messageUuid)
    messageUuid = null
  })

  test('sends a message shown as notification to the target user', async ({ page, testUser }) => {
    const subject = `E2E message ${Date.now()}`

    // messages are in the System Administration section
    await page.goto(Urls.home)
    await expect(page.getByTestId(TestId.sidebar.module('message_other'))).toHaveCount(0)
    await page.getByTestId(TestId.sidebar.module('systemAdmin')).hover()
    await page.getByTestId(TestId.sidebar.moduleBtn('message_other')).click()
    await expect(page).toHaveURL(Urls.messages)

    await page.getByRole('button', { name: 'New' }).click()
    await expect(page).toHaveURL(/\/app\/systemAdmin\/message\/[\w-]+\/$/)
    messageUuid = /message\/([\w-]+)\/$/.exec(page.url())![1]

    const subjectInput = page.locator('.message-details input').first()
    await subjectInput.fill(subject)
    await page
      .locator('.message-body-editor textarea:not([aria-hidden])')
      .fill(
        'Dear {{userTitleAndName}},\n\nPlease join the **Arena user meeting**: [register](https://example.org/register)'
      )
    await expect(page.locator('.message-body-preview strong')).toHaveText('Arena user meeting')

    // in app notification only (no emails), sent only to the test user (other workers must not see it)
    await page.getByRole('button', { name: 'Email', exact: true }).click()
    // severity shown in the notification (color and icon)
    await page.getByRole('button', { name: 'Warning', exact: true }).click()
    await page.getByRole('button', { name: 'Individual Users' }).click()
    await page.getByPlaceholder('Type an email address to include').fill(testUser.email)
    // the message is saved (debounced) after every change: wait for the last save before sending it
    const lastSave = page.waitForResponse((res) => res.request().method() === 'PUT' && res.url().endsWith(messageUuid!))
    await page.getByRole('button', { name: 'Add' }).click()
    await lastSave

    await page.getByRole('button', { name: 'Send Message' }).click()
    await page.getByRole('button', { name: 'Ok' }).click()
    expect(await waitForJobEnd(page)).toBe('succeeded')
    await page.getByRole('button', { name: 'Close' }).click()
    // a sent message cannot be edited anymore
    await expect(subjectInput).toBeDisabled()
    await expect(page.getByRole('button', { name: 'Send Message' })).toHaveCount(0)

    // the notification is shown in a dialog when the app starts, with the style of its severity
    await page.reload()
    const dialog = page.locator('.message-notification-dialog')
    const slide = dialog.locator('.message-notification-slide')
    await expect(slide.locator('.message-notification-slide__subject')).toHaveText(subject)
    await expect(slide).toHaveClass(/message-notification-slide--warning/)
    await expect(slide.locator('.message-notification-slide__body')).toContainText(`Dear ${testUser.name},`)
    // dismissed: not shown again in the dialog
    await dialog.getByText("Don't show these again").click()
    await dialog.locator('.modal-footer').getByRole('button', { name: 'Close' }).click()
    await expect(dialog).toHaveCount(0)
    await page.reload()
    await expect(page.locator('.app-header__user-controls')).toBeVisible()
    await expect(dialog).toHaveCount(0)

    // still available from the bell button in the header
    await page.locator('.app-header__user-controls button:has(.app-icon--notifications)').click()
    await expect(page.locator('.panel-right').getByText(subject)).toBeVisible()
    const notificationBody = page.locator('.message-notification__body')
    await expect(notificationBody).toContainText(`Dear ${testUser.name},`)
    await expect(notificationBody.locator('strong')).toHaveText('Arena user meeting')
    const link = notificationBody.getByRole('link', { name: 'register' })
    await expect(link).toHaveAttribute('href', 'https://example.org/register')
    await expect(link).toHaveCSS('text-decoration-line', 'underline')
    await expect(link).toHaveAttribute('target', '_blank')

    // the message is listed as sent
    await page.goto(Urls.messages)
    await expect(page.getByText(subject)).toBeVisible()
  })
})
