import { TestId } from '@webapp/utils/testId'
import { expect, test } from '../fixtures'
import { category, taxonomy } from '../fixtures/seed/sampleSurveyModel'
import { fillMetaItemCreateDialog } from '../helpers/metaItemCreateDialog'

const cases = [
  { type: 'category', url: '/app/designer/categories/', addBtn: '.btn-add-category', existingName: category.name },
  { type: 'taxonomy', url: '/app/designer/taxonomies/', addBtn: '.btn-add-taxonomy', existingName: taxonomy.name },
]

test.describe('Category and taxonomy name uniqueness', () => {
  for (const { type, url, addBtn, existingName } of cases) {
    test(`does not create a ${type} with the name of an existing one`, async ({ page, sampleSurvey: _ }) => {
      await page.goto(url)
      await page.locator(addBtn).click()

      const nameInput = page.locator(`input[data-testid="${TestId.metaItemCreateDialog.name}"]`)
      const confirmBtn = page.getByTestId(TestId.metaItemCreateDialog.addBtn)

      await nameInput.fill(existingName)
      await expect(confirmBtn).toBeDisabled()
      await expect(page.getByTestId(TestId.metaItemCreateDialog.error)).toContainText(
        `with the same name already exists: ${existingName}`
      )

      await nameInput.fill(`${existingName}_2`)
      await expect(confirmBtn).toBeEnabled()
    })
  }

  test('does not save the name of an existing category typed in the category editor', async ({
    page,
    sampleSurvey: _,
  }) => {
    await page.goto('/app/designer/categories/')
    await page.locator('.btn-add-category').click()
    await fillMetaItemCreateDialog(page, 'land_use')

    const nameInput = page.locator(`input[data-testid="${TestId.categoryDetails.categoryName}"]`)
    await expect(nameInput).toHaveValue('land_use')

    const namesSent: string[] = []
    page.on('request', (request) => {
      if (request.method() === 'PUT' && /\/categories\/[^/]+$/.test(request.url())) {
        namesSent.push(request.postDataJSON()?.value)
      }
    })
    // the duplicate name is kept only in the editor; the following unique name is saved
    await nameInput.fill(category.name)

    // the editor can't be left while the name is a duplicate
    const editorUrl = page.url()
    await page.getByRole('button', { name: 'Done' }).click()
    await expect(page.getByText(`The name "${category.name}" is already used by another category`)).toBeVisible()
    expect(page.url()).toBe(editorUrl)

    await Promise.all([
      page.waitForResponse(
        (response) => /\/categories\/[^/]+$/.test(response.url()) && response.request().method() === 'PUT'
      ),
      nameInput.fill('land_use_2'),
    ])
    expect(namesSent).toEqual(['land_use_2'])

    await page.reload()
    await expect(nameInput).toHaveValue('land_use_2')
  })
})
