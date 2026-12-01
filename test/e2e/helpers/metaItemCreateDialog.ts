import { Page } from '@playwright/test'

import { TestId } from '@webapp/utils/testId'

/**
 * Fills the name in the dialog shown to create a category or taxonomy and confirms it.
 */
export const fillMetaItemCreateDialog = async (page: Page, name: string): Promise<void> => {
  await page.locator(`input[data-testid="${TestId.metaItemCreateDialog.name}"]`).fill(name)
  await page.getByTestId(TestId.metaItemCreateDialog.addBtn).click()
}
