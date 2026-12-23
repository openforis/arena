import { Page } from '@playwright/test'
import path from 'node:path'

import type { ArenaUuid } from '@openforis/arena-core'
import { DB } from '@openforis/arena-server'

import { TestId } from '@webapp/utils/testId'
import { expect, test, TestSurvey } from '../fixtures'
import { category, sampleRecords, taxonomy } from '../fixtures/seed/sampleSurveyModel'
import { publishSurvey } from '../helpers/publish'
import { openRecord, unlockRecord } from '../helpers/records'
import { saveAreaScreenshot, saveScreenshot, savingWhatsNewScreenshots } from '../helpers/whatsNewScreenshots'

const imagePath = path.resolve(__dirname, '..', 'resources', 'item_image.png')

const fetchUuidByName = (survey: TestSurvey, table: string, name: string): Promise<string> =>
  DB.one(
    `SELECT uuid FROM survey_${survey.id}.${table}
    WHERE COALESCE(props_draft ->> 'name', props ->> 'name') = $1`,
    [name],
    (row: { uuid: ArenaUuid }) => row.uuid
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
      (row: { images: { fileUuid: ArenaUuid; name: string; width: number }[] }) => row.images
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

// sample photos of the import templates
const examplePhoto = (fileName: string) =>
  path.resolve(__dirname, '..', '..', '..', 'server/modules/survey/manager/itemImagesTemplateExamples', fileName)

const describeWhatsNewScreenshots = savingWhatsNewScreenshots ? test.describe : () => undefined

describeWhatsNewScreenshots("What's new screenshots", () => {
  test.use({ viewport: { width: 1366, height: 900 } })

  // dialogs fade in
  const waitForAnimations = (page: Page) =>
    page.waitForFunction(() => document.getAnimations().every((animation) => animation.playState !== 'running'))

  const fillImageProps = async (
    page: Page,
    image: ReturnType<Page['locator']>,
    { pictureType, caption, credit }: { pictureType: string; caption: string; credit: string }
  ) => {
    await image.locator('.form-item').first().locator('input').click()
    await page.getByRole('option', { name: pictureType }).click()
    await image.locator('.labels-editor input').first().fill(caption)
    await image.getByPlaceholder('Photographer, license...').fill(credit)
  }

  const uploadItemImages = async (page: Page, levelIndex: number, itemIndex: number, files: string[]) => {
    const item = page.getByTestId(TestId.categoryDetails.item(levelIndex, itemIndex))
    await item.locator('.category__item-header').click()
    for (const file of files) {
      const saved = page.waitForResponse(
        (response) =>
          response.ok() && response.request().method() === 'PUT' && response.request().postDataJSON()?.key === 'images'
      )
      await item.locator('.item-images-editor input[type="file"]').setInputFiles(examplePhoto(file))
      await saved
    }
  }

  test('item images: taxon editor, viewer and data entry tiles', async ({ page, sampleSurvey }) => {
    // taxon editor with two images
    const taxonomyUuid = await fetchUuidByName(sampleSurvey, 'taxonomy', taxonomy.name)
    await page.goto(`/app/designer/taxonomy/${taxonomyUuid}/`)
    await page.locator('.taxonomy__taxon-actions').first().getByRole('button').first().click()
    const taxonEditor = page.locator('.taxon-editor dialog')
    for (const file of ['ceiba.jpg', 'leaf.jpg']) {
      await imagesInput(page).setInputFiles(examplePhoto(file))
      await expect(taxonEditor.locator('.item-images-editor__image img')).toHaveCount(file === 'ceiba.jpg' ? 1 : 2)
    }
    const imagesEditor = taxonEditor.locator('.item-images-editor')
    const imageEditors = imagesEditor.locator('.item-images-editor__image')
    await fillImageProps(page, imageEditors.nth(0), {
      pictureType: 'Whole tree / plant',
      caption: 'Buttress roots of a mature tree',
      credit: 'prodewald (CC0)',
    })
    await fillImageProps(page, imageEditors.nth(1), {
      pictureType: 'Leaf',
      caption: 'Bipinnate leaves',
      credit: 'JHenryW (CC0)',
    })
    // no focused input in the screenshot
    await imagesEditor.locator('> legend').click()
    await imagesEditor.scrollIntoViewIfNeeded()
    await saveScreenshot(imagesEditor, 'itemImagesEditor')

    // viewer
    await imagesEditor.locator('.item-images-editor__image .item-image-thumbnail').first().click()
    const viewer = page.locator('.item-images-viewer dialog')
    await expect(viewer.locator('img')).toBeVisible()
    await waitForAnimations(page)
    await saveScreenshot(viewer, 'itemImagesViewer', 'jpeg')
    await page.keyboard.press('Escape')

    // category items with images, shown as large tiles in data entry
    const categoryUuid = await fetchUuidByName(sampleSurvey, 'category', category.name)
    await page.goto(`/app/designer/category/${categoryUuid}/`)
    await page.getByTestId(TestId.categoryDetails.item(0, 0)).locator('.category__item-header').click()
    await uploadItemImages(page, 1, 0, ['forest.jpg', 'bark.jpg'])
    await uploadItemImages(page, 1, 1, ['grassland.jpg'])
    await DB.none(
      `UPDATE survey_${sampleSurvey.id}.node_def
      SET props_draft = props_draft || '{"layout":{"0":{"itemImagesDisplay":"tiles","renderType":"checkbox"}}}'::jsonb
      WHERE props ->> 'name' = 'cluster_region'`
    )
    await page.goto('/app/designer/formDesigner/')
    await page.getByTestId(TestId.surveyForm.previewOpenBtn).click()
    const regionWrapper = page.getByTestId(TestId.surveyForm.nodeDefWrapper('cluster_region'))
    await regionWrapper.getByText('region 00 (00)').click()
    await expect(regionWrapper.locator('.code-item-choice.selected')).toHaveCount(1)
    await expect(regionWrapper.locator('.item-image-thumbnail img')).toHaveCount(2)
    await page.mouse.move(0, 0)
    await saveAreaScreenshot({ page, locators: [regionWrapper], name: 'itemImagesDataEntry' })
  })
})
