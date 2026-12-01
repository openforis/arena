import { TestId } from '@webapp/utils/testId'
import { expect, test } from '../fixtures'
import { category, taxonomy } from '../fixtures/seed/sampleSurveyModel'
import { FormDesigner } from '../helpers/formDesigner'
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

  test('does not close the editor panel of the node definition while the name is a duplicate', async ({
    page,
    sampleSurvey: _,
  }) => {
    const designer = new FormDesigner(page)
    await designer.goto()
    const closePanel = () => page.getByTestId(TestId.panelRight.closeBtn).click()

    // category panel (code attribute)
    await designer.addChild('cluster', 'code')
    await designer.fillDetails({ name: 'cluster_land_use', label: 'Cluster land use' })
    await page.getByTestId(TestId.categorySelector.addCategoryBtn).click()
    await fillMetaItemCreateDialog(page, 'land_use')
    const categoryNameInput = page.locator(`input[data-testid="${TestId.categoryDetails.categoryName}"]`)
    await categoryNameInput.fill(category.name)
    await closePanel()
    await expect(page.getByText(`The name "${category.name}" is already used by another category`)).toBeVisible()
    await expect(categoryNameInput).toBeVisible()

    await Promise.all([
      page.waitForResponse(
        (response) => /\/categories\/[^/]+$/.test(response.url()) && response.request().method() === 'PUT'
      ),
      categoryNameInput.fill('land_use'),
    ])
    await closePanel()
    await expect(categoryNameInput).toBeHidden()
    await designer.saveAndBack('Cluster land use')

    // taxonomy panel (taxon attribute)
    await designer.addChild('cluster', 'taxon')
    await designer.fillDetails({ name: 'cluster_species', label: 'Cluster species' })
    await page.getByTestId(TestId.nodeDefDetails.taxonomySelectorAddBtn).click()
    await fillMetaItemCreateDialog(page, 'trees')
    const taxonomyNameInput = page.locator(`input[data-testid="${TestId.taxonomyDetails.taxonomyName}"]`)
    await taxonomyNameInput.fill(taxonomy.name)
    await closePanel()
    await expect(page.getByText(`The name "${taxonomy.name}" is already used by another taxonomy`)).toBeVisible()
    await expect(taxonomyNameInput).toBeVisible()

    await Promise.all([
      page.waitForResponse(
        (response) => /\/taxonomies\/[^/]+$/.test(response.url()) && response.request().method() === 'PUT'
      ),
      taxonomyNameInput.fill('trees'),
    ])
    await closePanel()
    await expect(taxonomyNameInput).toBeHidden()
  })
})
