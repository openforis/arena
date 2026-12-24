import type { Locator, Page } from '@playwright/test'
import { readFileSync } from 'fs'
import path from 'path'
import sharp from 'sharp'

import { TestId } from '@webapp/utils/testId'
import { expect, test } from '../fixtures'
import { clusterImage } from '../fixtures/seed/sampleSurveyModel'
import { FormDesigner } from '../helpers/formDesigner'
import { RecordForm } from '../helpers/recordForm'
import { Urls } from '../helpers/urls'
import { saveAreaScreenshot, saveScreenshot, savingWhatsNewScreenshots } from '../helpers/whatsNewScreenshots'

const imagePath = path.resolve(process.cwd(), 'test/e2e/resources/item_image.png')
const replacingImagePath = path.resolve(process.cwd(), 'web-resources/img/of_icon.png')

const naturalWidth = (img: Locator) => img.evaluate((el: HTMLImageElement) => (el.complete ? el.naturalWidth : 0))

const uploadImage = async ({ page, input, file }: { page: Page; input: Locator; file: string }) => {
  const persisted = page.waitForResponse(
    (response) => response.request().method() === 'POST' && /\/record\/[\w-]+\/node$/.test(response.url())
  )
  await input.setInputFiles(file)
  expect((await persisted).ok()).toBeTruthy()
}

const addRecord = async (page: Page) => {
  await page.goto(Urls.records)
  await page.getByTestId(TestId.records.addBtn).click()
  await expect(page.getByTestId(TestId.surveyForm.surveyForm)).toBeVisible()
  return new RecordForm(page).nodeDefWrapper(clusterImage.name)
}

test.describe('Image preview enabled in the node def', () => {
  test.use({ sampleSurveyOptions: { withClusterImage: true, clusterImagePreviewShown: true } })

  test('shows, replaces, reloads and removes the image in the form', async ({ page, sampleSurvey: _ }) => {
    const wrapper = await addRecord(page)
    const preview = wrapper.getByTestId(TestId.surveyForm.fileInlinePreview(clusterImage.name))
    const img = preview.locator('img')
    await expect(img).toHaveCount(0)

    await uploadImage({ page, input: wrapper.locator('input[type="file"]'), file: imagePath })
    // the image is loaded only when it comes into view
    await preview.scrollIntoViewIfNeeded()
    await expect(img).toBeVisible()
    await expect.poll(() => naturalWidth(img)).toBe(64)

    await uploadImage({ page, input: wrapper.locator('input[type="file"]'), file: replacingImagePath })
    await expect.poll(() => naturalWidth(img)).toBeGreaterThan(64)

    // thumbnail downloaded from the server
    const thumbnailResponse = page.waitForResponse(/\/file-thumbnail\?/)
    await page.reload()
    await preview.scrollIntoViewIfNeeded()
    expect((await thumbnailResponse).headers()['content-type']).toBe('image/webp')
    await expect(img).toBeVisible()
    await expect.poll(() => naturalWidth(img)).toBeGreaterThan(64)

    // original image in a dialog
    await img.click()
    const dialog = page.getByTestId(TestId.modal.modal)
    await expect(dialog.locator('img')).toBeVisible()
    const downloadPromise = page.waitForEvent('download')
    await dialog.getByRole('button', { name: 'Download' }).click()
    const download = await downloadPromise
    expect(download.suggestedFilename()).toBe(path.basename(replacingImagePath))
    expect(readFileSync(await download.path())).toEqual(readFileSync(replacingImagePath))
    await dialog.getByRole('button', { name: 'Close' }).click()
    await expect(dialog).toBeHidden()

    await wrapper.getByRole('button', { name: 'Delete' }).click()
    await page.getByTestId(TestId.modal.modal).getByRole('button', { name: 'Ok' }).click()
    await expect(img).toHaveCount(0)
  })

  test('keeps the download button of the dialog visible with a portrait image', async ({
    page,
    sampleSurvey: _,
  }, testInfo) => {
    const portraitImagePath = testInfo.outputPath('portrait.jpg')
    await sharp({ create: { width: 1200, height: 1600, channels: 3, background: 'green' } }).toFile(portraitImagePath)

    const wrapper = await addRecord(page)
    await uploadImage({ page, input: wrapper.locator('input[type="file"]'), file: portraitImagePath })
    const preview = wrapper.getByTestId(TestId.surveyForm.fileInlinePreview(clusterImage.name))
    await preview.scrollIntoViewIfNeeded()
    await preview.getByRole('button').click()

    const dialog = page.getByTestId(TestId.modal.modal)
    await expect.poll(() => naturalWidth(dialog.locator('img'))).toBe(1200)
    for (const viewport of [
      { width: 1366, height: 650 },
      { width: 1440, height: 800 },
      { width: 2560, height: 1440 },
    ]) {
      await page.setViewportSize(viewport)
      await expect(dialog.getByRole('button', { name: 'Download' })).toBeInViewport({ ratio: 1 })
    }
  })
})

test.describe('Image preview enabled in a multiple attribute', () => {
  test.use({
    sampleSurveyOptions: { withClusterImage: true, clusterImagePreviewShown: true, clusterImageMultiple: true },
  })

  test('shows a preview for every image', async ({ page, sampleSurvey: _ }) => {
    const wrapper = await addRecord(page)
    const previews = wrapper.getByTestId(TestId.surveyForm.fileInlinePreview(clusterImage.name))
    const images = previews.locator('img')

    await uploadImage({ page, input: wrapper.locator('input[type="file"]').last(), file: imagePath })
    await previews.first().scrollIntoViewIfNeeded()
    await expect(images).toHaveCount(1)
    await uploadImage({ page, input: wrapper.locator('input[type="file"]').last(), file: replacingImagePath })
    await expect(previews).toHaveCount(2)
    await previews.last().scrollIntoViewIfNeeded()
    await expect(images).toHaveCount(2)
    await expect.poll(() => naturalWidth(images.first())).toBe(64)
    await expect.poll(() => naturalWidth(images.last())).toBeGreaterThan(64)
  })

  test('requests each image only when it comes into view', async ({ page, sampleSurvey: _ }) => {
    const wrapper = await addRecord(page)
    const previews = wrapper.getByTestId(TestId.surveyForm.fileInlinePreview(clusterImage.name))
    const filesCount = 4
    for (let count = 1; count <= filesCount; count += 1) {
      // NOSONAR: one upload after the other, as a user does
      await uploadImage({ page, input: wrapper.locator('input[type="file"]').last(), file: replacingImagePath })
      await expect(previews).toHaveCount(count)
    }

    const requestedUrls = new Set<string>()
    page.on('request', (request) => {
      if (request.url().includes('/file-thumbnail')) requestedUrls.add(request.url())
    })
    await page.reload()
    await expect(previews).toHaveCount(filesCount)
    // the images are below the visible part of the form
    await expect(previews.first()).not.toBeInViewport()
    expect(requestedUrls.size).toBe(0)

    await previews.first().scrollIntoViewIfNeeded()
    await expect(previews.first().locator('img')).toBeVisible()
    await expect(previews.last()).not.toBeInViewport()
    expect(requestedUrls.size).toBeLessThan(filesCount)

    await previews.last().scrollIntoViewIfNeeded()
    await expect(previews.last().locator('img')).toBeVisible()
  })
})

test.describe('Image preview not enabled in the node def', () => {
  test.use({ sampleSurveyOptions: { withClusterImage: true } })

  test('shows the preview only in the tooltip, until enabled in the form designer', async ({
    page,
    sampleSurvey: _,
  }) => {
    const wrapper = await addRecord(page)
    await uploadImage({ page, input: wrapper.locator('input[type="file"]'), file: imagePath })
    await expect(wrapper.locator('.survey-form__node-def-file__download-btn')).toBeVisible()
    await expect(wrapper.locator('img')).toHaveCount(0)
    await wrapper.locator('.survey-form__node-def-file__download-btn').hover()
    await expect(page.locator('.image-preview-tooltip img')).toBeVisible()

    const designer = new FormDesigner(page)
    await designer.goto()
    await designer.edit(clusterImage.name)
    const checkbox = page.getByRole('checkbox', { name: 'Show image preview in the form' })
    await checkbox.check()
    await expect(checkbox).toBeChecked()
    await designer.saveAndBack(clusterImage.label)
    await expect(page.getByTestId(TestId.surveyForm.fileInlinePreviewPlaceholder(clusterImage.name))).toBeVisible()

    await designer.edit(clusterImage.name)
    // the option is only for images
    await page.getByRole('button', { name: 'Video' }).click()
    await expect(checkbox).toHaveCount(0)
  })
})

const describeWhatsNewScreenshots = savingWhatsNewScreenshots ? test.describe : () => undefined

describeWhatsNewScreenshots("What's new screenshots", () => {
  test.use({
    sampleSurveyOptions: { withClusterImage: true, clusterImagePreviewShown: true },
    viewport: { width: 1366, height: 900 },
  })

  test('image preview: form designer, data entry and dialog', async ({ page, sampleSurvey: _ }) => {
    const designer = new FormDesigner(page)
    await designer.goto()
    const designerItem = page
      .locator('.react-grid-item')
      .filter({ has: page.getByTestId(TestId.surveyForm.nodeDefWrapper(clusterImage.name)) })
    await designerItem.scrollIntoViewIfNeeded()
    await saveAreaScreenshot({ page, locators: [designerItem], name: 'imagePreviewDesigner' })

    const wrapper = await addRecord(page)
    const examplePhoto = path.resolve(
      process.cwd(),
      'server/modules/survey/manager/itemImagesTemplateExamples/forest.jpg'
    )
    await uploadImage({ page, input: wrapper.locator('input[type="file"]'), file: examplePhoto })
    const preview = wrapper.getByTestId(TestId.surveyForm.fileInlinePreview(clusterImage.name))
    await preview.scrollIntoViewIfNeeded()
    await expect(preview.locator('img')).toBeVisible()
    await page.mouse.move(0, 0)
    await saveAreaScreenshot({ page, locators: [wrapper], name: 'imagePreviewDataEntry', type: 'jpeg' })

    await preview.getByRole('button').click()
    const dialog = page.getByTestId(TestId.modal.modal)
    await expect(dialog.locator('img')).toBeVisible()
    await page.mouse.move(0, 0)
    // dialogs fade in
    await page.waitForFunction(() => document.getAnimations().every(({ playState }) => playState !== 'running'))
    await saveScreenshot(page.locator('.image-viewer-dialog .modal-content'), 'imagePreviewDialog', 'jpeg')
  })
})
