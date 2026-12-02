import { TestId } from '@webapp/utils/testId'
import { expect, test } from '../fixtures'
import { fillMetaItemCreateDialog } from '../helpers/metaItemCreateDialog'

const chainsUrl = '/app/analysis/chains/'

test.describe('Chain name', () => {
  test('asks for a unique name when creating a chain', async ({ page, sampleSurvey: _ }) => {
    await page.goto(chainsUrl)
    await page.getByTestId(TestId.chainList.addBtn).click()
    await fillMetaItemCreateDialog(page, 'volume')

    const chainNameInput = page.locator(`input[data-testid="${TestId.chainDetails.chainName}"]`)
    await expect(chainNameInput).toHaveValue('volume')

    // leave the chain without a label (confirm page unload)
    page.on('dialog', (dialog) => dialog.accept())
    await page.goto(chainsUrl)
    await page.getByTestId(TestId.chainList.addBtn).click()

    const nameInput = page.locator(`input[data-testid="${TestId.metaItemCreateDialog.name}"]`)
    const confirmBtn = page.getByTestId(TestId.metaItemCreateDialog.addBtn)

    await nameInput.fill('volume')
    await expect(confirmBtn).toBeDisabled()
    await expect(page.getByTestId(TestId.metaItemCreateDialog.error)).toContainText(
      'A processing chain with the same name already exists: volume'
    )

    await nameInput.fill('volume_2')
    await expect(confirmBtn).toBeEnabled()
  })
})
