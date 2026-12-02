import { Page } from '@playwright/test'
import path from 'node:path'

import { TestId } from '@webapp/utils/testId'
import { expect, test } from '../fixtures'
import { taxonomy } from '../fixtures/seed/sampleSurveyModel'
import { FormDesigner } from '../helpers/formDesigner'
import { fillMetaItemCreateDialog } from '../helpers/metaItemCreateDialog'
import { publishSurvey, waitForJobEnd } from '../helpers/publish'
import { exportSurvey, verifySampleTaxonomies } from '../helpers/surveyExport'
import { Urls } from '../helpers/urls'
import { saveAreaScreenshot, saveScreenshot, savingWhatsNewScreenshots } from '../helpers/whatsNewScreenshots'

const resourcePath = (fileName: string) => path.resolve(__dirname, '..', 'resources', fileName)

/**
 * Fills the specified taxonomy editor field and waits for the change to be saved.
 * @param {string} selector - Field selector.
 * @param {string} value - Value to fill.
 */
const fillAndWait = async (page: Page, selector: string, value: string): Promise<void> => {
  await Promise.all([
    page.waitForResponse((response) => /\/taxonomies\//.test(response.url()) && response.request().method() === 'PUT'),
    page.locator(selector).fill(value),
  ])
}

const uploadTaxa = async (page: Page, fileName: string): Promise<string> => {
  await page.getByTestId(TestId.taxonomyDetails.uploadInput).setInputFiles(resourcePath(fileName))
  return waitForJobEnd(page)
}

test.describe('Taxonomy edit', () => {
  // long UI flow (many node defs edited and saved one by one)
  test.slow()

  test('creates a taxonomy from a taxon attribute and imports its taxa from CSV', async ({
    page,
    survey: _,
  }, testInfo) => {
    const designer = new FormDesigner(page)
    await designer.gotoWithClusterRootEntity()

    await designer.addChild('cluster', 'taxon')
    await designer.fillDetails({ name: 'species', label: 'Species' })

    await page.getByTestId(TestId.nodeDefDetails.taxonomySelectorAddBtn).click()
    await fillMetaItemCreateDialog(page, taxonomy.name)
    await expect(page.locator(`input[data-testid="${TestId.taxonomyDetails.taxonomyName}"]`)).toHaveValue(taxonomy.name)
    await fillAndWait(
      page,
      `input[data-testid="${TestId.taxonomyDetails.taxonomyDescription()}"], textarea[data-testid="${TestId.taxonomyDetails.taxonomyDescription()}"]`,
      taxonomy.description
    )

    // invalid file: duplicate codes
    expect(await uploadTaxa(page, `${taxonomy.name}_invalid.csv`)).toBe('failed')
    const jobModal = page.getByTestId(TestId.modal.modal)
    await expect(jobModal.getByText('Duplicate code').filter({ visible: true }).first()).toBeVisible()
    await jobModal.getByRole('button', { name: 'Close' }).click()

    // valid file
    expect(await uploadTaxa(page, `${taxonomy.name}.csv`)).toBe('succeeded')
    await jobModal.getByRole('button', { name: 'Close' }).click()
    await expect(page.getByText('Afzelia quanzensis')).toBeVisible()

    await page.getByTestId(TestId.panelRight.closeBtn).click()
    await expect(page.getByText('Taxonomy', { exact: true }).first()).toBeVisible()
    await designer.saveAndBack('Species')

    await publishSurvey(page)

    const surveyExport = await exportSurvey(page, testInfo, { withData: false })
    verifySampleTaxonomies(surveyExport)
    const taxonomyUuid = (Object.values(surveyExport.entry('taxonomies/taxonomies.json'))[0] as any).uuid
    expect(surveyExport.nodeDefByName('species').props.taxonomyUuid).toBe(taxonomyUuid)
  })
})

const describeWhatsNewScreenshots = savingWhatsNewScreenshots ? test.describe : () => undefined

describeWhatsNewScreenshots("What's new screenshots", () => {
  // the whole taxon editor dialog, without scrolling
  test.use({ viewport: { width: 1366, height: 900 } })

  // menus and dialogs fade in
  const waitForAnimations = (page: Page) =>
    page.waitForFunction(() => document.getAnimations().every((animation) => animation.playState !== 'running'))

  test('taxonomy editor: taxa added, edited and sorted one by one', async ({ page, sampleSurvey: _ }) => {
    await page.goto(Urls.taxonomies)
    await page.getByText(taxonomy.name, { exact: true }).click()

    const editor = page.locator('.taxonomy')
    await expect(editor.getByText('Afzelia quanzensis')).toBeVisible()
    await saveScreenshot(editor, 'taxonomyEditor')

    const header = page.locator('.taxonomy__taxa-header-left')
    await header.getByRole('button', { name: 'Sort' }).click()
    const sortMenu = page.getByRole('menu')
    await expect(sortMenu.getByText('By scientific name')).toBeVisible()
    await waitForAnimations(page)
    await saveAreaScreenshot({ page, locators: [header, sortMenu], name: 'taxonomyEditorSort', marginRight: 200 })
    await page.keyboard.press('Escape')

    // vernacular names (English and Swahili) imported from file, to show them in the taxon editor
    expect(await uploadTaxa(page, `${taxonomy.name}.csv`)).toBe('succeeded')
    await page.getByTestId(TestId.modal.modal).getByRole('button', { name: 'Close' }).click()
    await expect(editor.getByText('Mbambakofi')).toBeVisible()

    await editor.getByText('Afzelia quanzensis').click()
    const taxonEditor = page.locator('.taxon-editor dialog')
    const vernacularNames = taxonEditor.locator('.taxon-editor__vernacular-names-list').first()
    await vernacularNames.getByRole('button', { name: 'Add name' }).click()
    await vernacularNames.locator('input').last().fill('African mahogany')
    await waitForAnimations(page)
    await saveScreenshot(taxonEditor, 'taxonEditor')
  })
})
