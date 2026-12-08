import { Page } from '@playwright/test'
import path from 'node:path'

import { DB } from '@openforis/arena-server'

import { TestId } from '@webapp/utils/testId'
import { expect, test, TestSurvey } from '../fixtures'
import { category, sampleRecords, taxonomy } from '../fixtures/seed/sampleSurveyModel'
import { publishSurvey } from '../helpers/publish'
import { openRecord, unlockRecord } from '../helpers/records'

const imagePath = path.resolve(__dirname, '..', 'resources', 'item_image.png')

const fetchUuidByName = (survey: TestSurvey, table: string, name: string): Promise<string> =>
  DB.one(
    `SELECT uuid FROM survey_${survey.id}.${table}
    WHERE COALESCE(props_draft ->> 'name', props ->> 'name') = $1`,
    [name],
    (row: { uuid: string }) => row.uuid
  )

const imagesInput = (page: Page) => page.locator('.item-images-editor input[type="file"]')

test.describe('Category item and taxon images', () => {
  test.use({ sampleSurveyOptions: { records: sampleRecords } })

  test('adds an image to a category item and shows it in data entry', async ({ page, sampleSurvey }) => {
    const categoryUuid = await fetchUuidByName(sampleSurvey, 'category', category.name)
    await page.goto(`/app/designer/category/${categoryUuid}/`)
    await page.getByTestId(TestId.categoryDetails.item(0, 0)).locator('.category__item-header').click()

    const imagesSaved = page.waitForResponse(
      (response) =>
        response.ok() &&
        response.request().method() === 'PUT' &&
        /\/items\//.test(response.url()) &&
        response.request().postDataJSON()?.key === 'images'
    )
    await imagesInput(page).setInputFiles(imagePath)
    await imagesSaved
    await expect(page.locator('.item-images-editor__image img')).toBeVisible()
    await expect(page.locator('.category__item-thumbnail img')).toBeVisible()

    // the stored image has been resized and converted (WebP or JPEG) in the browser
    const images = await DB.one(
      `SELECT props_draft -> 'images' AS images FROM survey_${sampleSurvey.id}.category_item
      WHERE props_draft -> 'images' IS NOT NULL`,
      [],
      (row: { images: { fileUuid: string; name: string; width: number }[] }) => row.images
    )
    expect(images).toHaveLength(1)
    expect(images[0].name).toMatch(/^item_image\.(webp|jpg)$/)
    expect(images[0].width).toBe(64)

    // images are visible in data entry once published (the publish keeps the image files still referenced)
    await publishSurvey(page)
    const fileCount = await DB.one(
      `SELECT COUNT(*)::int AS count FROM survey_${sampleSurvey.id}.file WHERE props ->> 'type' = 'categoryItemImage'`,
      [],
      (row: { count: number }) => row.count
    )
    expect(fileCount).toBe(1)

    // data entry: thumbnail next to the selected item (cluster country '0'), the viewer opens on click
    await openRecord(page, sampleRecords[0].cluster_id)
    const thumbnail = page
      .getByTestId(TestId.surveyForm.nodeDefWrapper('cluster_country'))
      .locator('.item-image-thumbnail img')
    await expect(thumbnail).toBeVisible()
    await thumbnail.click()
    await expect(page.locator('.item-images-viewer img')).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.locator('.item-images-viewer')).toHaveCount(0)

    // editable record: thumbnail in the dropdown selected value
    await unlockRecord(page)
    await expect(thumbnail).toBeVisible()
  })

  test('adds an image to a taxon in the taxon editor', async ({ page, sampleSurvey }) => {
    const taxonomyUuid = await fetchUuidByName(sampleSurvey, 'taxonomy', taxonomy.name)
    await page.goto(`/app/designer/taxonomy/${taxonomyUuid}/`)
    await page.locator('.taxonomy__taxon-actions').first().getByRole('button').first().click()

    await imagesInput(page).setInputFiles(imagePath)
    await expect(page.locator('.item-images-editor__image img')).toBeVisible()
    const taxonSaved = page.waitForResponse(
      (response) =>
        response.ok() &&
        /\/taxa\//.test(response.url()) &&
        response.request().method() === 'PUT' &&
        !response.request().postDataJSON()?.dryRun
    )
    await page.getByTestId(TestId.modal.modal).getByRole('button', { name: 'Save' }).click()
    await taxonSaved
    await expect(page.locator('.taxonomy__taxon-scientific-name .item-image-thumbnail img').first()).toBeVisible()
  })
})
