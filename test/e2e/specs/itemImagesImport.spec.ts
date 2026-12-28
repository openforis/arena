import fs from 'node:fs'

import type { ArenaUuid } from '@openforis/arena-core'
import { DB } from '@openforis/arena-server'

import { TestId } from '@webapp/utils/testId'
import { expect, test, TestSurvey } from '../fixtures'
import type { ArenaApi } from '../fixtures/arenaApi'
import { category, taxonomy } from '../fixtures/seed/sampleSurveyModel'
import { waitForJobEnd } from '../helpers/publish'

type ImageRow = {
  images: { fileUuid: ArenaUuid; name: string; pictureType?: string; captions?: object; credit?: string }[]
}

const fetchUuidByName = (survey: TestSurvey, table: string, name: string): Promise<string> =>
  DB.one(
    `SELECT uuid FROM survey_${survey.id}.${table}
    WHERE COALESCE(props_draft ->> 'name', props ->> 'name') = $1`,
    [name],
    (row: { uuid: ArenaUuid }) => row.uuid
  )

const fetchImages = (survey: TestSurvey, table: string): Promise<ImageRow[]> =>
  DB.manyOrNone(
    `SELECT COALESCE(props_draft -> 'images', props -> 'images') AS images FROM survey_${survey.id}.${table}
    WHERE jsonb_array_length(COALESCE(props_draft -> 'images', props -> 'images', '[]'::jsonb)) > 0`
  )

const downloadTemplate = async (api: ArenaApi, url: string, filePath: string): Promise<void> => {
  const { contentType, body } = await api.getFile(url)
  expect(contentType).toContain('application/zip')
  fs.writeFileSync(filePath, body)
}

test.describe('Category item and taxon images import (ZIP)', () => {
  // draft category and taxonomy: their items are replaced by the imported ones
  test.use({ sampleSurveyOptions: { publish: false } })

  test('imports the category template with images', async ({ api, page, sampleSurvey }, testInfo) => {
    const categoryUuid = await fetchUuidByName(sampleSurvey, 'category', category.name)
    const zipPath = testInfo.outputPath('category_template.zip')
    await downloadTemplate(
      api,
      `/api/survey/${sampleSurvey.id}/categories/${categoryUuid}/import-template/?fileFormat=csv&withImages=true`,
      zipPath
    )

    await page.goto(`/app/designer/category/${categoryUuid}/`)
    await page.locator('.import-btn').click()
    await page.locator('.file-upload-dialog input[type="file"]').setInputFiles(zipPath)
    await page.locator('.file-upload-dialog').getByRole('button', { name: 'Ok' }).click()
    // the import summary shows the image columns and the number of image files
    const summary = page.locator('.category__import-summary')
    await expect(summary.getByText('Image 1', { exact: true })).toBeVisible()
    await expect(summary.locator('.category__import-summary-images-info')).toContainText('3 image files')
    await page.locator('.btn-import').click()
    expect(await waitForJobEnd(page), await page.locator('.app-job-monitor').innerText()).toBe('succeeded')

    // template: the first item has 2 images (max count default), the second one 1
    const rows = await fetchImages(sampleSurvey, 'category_item')
    expect(rows.map((row) => row.images.length).sort()).toEqual([1, 2])
    const images = rows.flatMap((row) => row.images)
    expect(images.every((image) => /\.(webp|jpg)$/.test(image.name))).toBe(true)
    expect(images.map((image) => image.pictureType).sort()).toEqual(['detail', 'general', 'general'])
  })

  test('imports the taxonomy template with images', async ({ api, page, sampleSurvey }, testInfo) => {
    const taxonomyUuid = await fetchUuidByName(sampleSurvey, 'taxonomy', taxonomy.name)
    const zipPath = testInfo.outputPath('taxonomy_template.zip')
    await downloadTemplate(
      api,
      `/api/survey/${sampleSurvey.id}/taxonomies/${taxonomyUuid}/import-template/?fileFormat=xlsx&templateType=specific&withImages=true`,
      zipPath
    )

    await page.goto(`/app/designer/taxonomy/${taxonomyUuid}/`)
    await page.getByTestId(TestId.taxonomyDetails.uploadInput).setInputFiles(zipPath)
    expect(await waitForJobEnd(page), await page.locator('.app-job-monitor').innerText()).toBe('succeeded')

    const rows = await fetchImages(sampleSurvey, 'taxon')
    expect(rows.map((row) => row.images.length).sort()).toEqual([1, 2])
    expect(
      rows
        .flatMap((row) => row.images)
        .map((image) => image.pictureType)
        .sort()
    ).toEqual(['leaf', 'wholePlant', 'wholePlant'])
    // the template credits the authors of the example photos
    expect(rows.flatMap((row) => row.images).map((image) => image.credit)).toContain('prodewald (CC0)')
    await expect(page.locator('.taxonomy__taxon-scientific-name .item-image-thumbnail img').first()).toBeVisible()
  })
})
