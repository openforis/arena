import type { Page } from '@playwright/test'

import { FileFormats } from '@core/fileFormats'
import { toFileContent } from '@test/utils/flatDataImportTestUtils'
import { TestId } from '@webapp/utils/testId'
import { expect, generateSurveyName, test } from '../fixtures'
import { insertSampleSurvey } from '../fixtures/seed/sampleSurvey'
import { plot, sampleRecords } from '../fixtures/seed/sampleSurveyModel'
import { RecordForm } from '../helpers/recordForm'
import { openRecord, unlockRecord } from '../helpers/records'
import { Urls } from '../helpers/urls'

const jobTimeout = 30_000

const plotTableRecords = sampleRecords.map((record) => ({ ...record, trees: [] }))

const plotDataRows = (page: Page) => page.getByTestId(/^plot-row-\d+$/)


const selectImportFile = async ({ page, rows }: { page: Page; rows: string[][] }) => {
  const content = await toFileContent({ fileFormat: FileFormats.csv, rows })
  await page.locator('.dropzone input[type="file"]').setInputFiles({
    name: 'plot-import.csv',
    mimeType: 'text/csv',
    buffer: Buffer.from(content),
  })
}

const openPlotImportDialog = async (page: Page) => {
  await page.getByTestId(TestId.surveyForm.tableImportExportBtn(plot.name)).click()
  await page.getByRole('menuitem', { name: 'Import data' }).click()
  await expect(page.getByText(/Import into .+ \/ Plot/)).toBeVisible()
}

test.use({
  sampleSurveyOptions: {
    withExpressions: false,
    records: plotTableRecords,
    plotRenderAsTable: true,
    plotTableWithoutTree: true,
  },
})

test('shows Import / Export on an editable plot table', async ({ page, sampleSurvey: _ }) => {
  await openRecord(page, sampleRecords[0].cluster_id, { unlock: true })
  await page.getByTestId(TestId.surveyForm.tableImportExportBtn('plot')).click()
  await expect(page.getByRole('menuitem', { name: 'Download template (CSV)' })).toBeVisible()
})

test('imports rows into the open table without parent keys', async ({ page, sampleSurvey: _ }) => {
  const record = plotTableRecords[0]
  const newPlotId = '99'
  const newPlotText = 'Imported plot row'

  await openRecord(page, record.cluster_id, { unlock: true })
  await expect(plotDataRows(page)).toHaveCount(1)
  await openPlotImportDialog(page)
  await selectImportFile({
    page,
    rows: [
      ['plot_id', 'plot_text'],
      [newPlotId, newPlotText],
    ],
  })
  await page.getByRole('button', { name: 'Validate file' }).click()
  await expect(page.getByText('1 to add')).toBeVisible({ timeout: jobTimeout })

  await page.getByTestId(TestId.surveyForm.tableImportConfirmBtn).click()
  await expect(page.locator('.app-job-monitor')).toBeHidden({ timeout: jobTimeout })
  await expect(page.getByText(/Import into .+ \/ Plot/)).toBeHidden({ timeout: jobTimeout })
  await new RecordForm(page).waitForHeaderLoader()
  await expect(plotDataRows(page)).toHaveCount(2, { timeout: jobTimeout })
  await expect(page.locator(`input[value="${newPlotText}"]`)).toBeVisible()
})

test('deletes selected rows after confirmation', async ({ page, sampleSurvey: _ }) => {
  const record = plotTableRecords[0]

  await openRecord(page, record.cluster_id, { unlock: true })

  const plotRows = plotDataRows(page)
  const plotRowsBefore = await plotRows.count()
  expect(plotRowsBefore).toBeGreaterThan(0)

  await expect(plotDataRows(page)).toHaveCount(1)
  await page.getByTestId(TestId.surveyForm.tableSelectAll(plot.name)).click({ force: true })
  await page.getByTestId(TestId.surveyForm.tableImportExportBtn(plot.name)).click()
  const deleteMenuItem = page.getByRole('menuitem', { name: 'Delete selected rows' })
  await expect(deleteMenuItem).toBeEnabled()
  await deleteMenuItem.click()
  await expect(page.getByText(`Delete ${1} selected rows?`)).toBeVisible()
  await page.getByTestId(TestId.surveyForm.tableDeleteConfirmBtn).click()
  await new RecordForm(page).waitForHeaderLoader()
  await expect(plotRows).toHaveCount(plotRowsBefore - 1, { timeout: jobTimeout })
})

test('hides the menu for a view-only session and for an Enumerate table', async ({
  page,
  sampleSurvey: _,
  testUser,
}, testInfo) => {
  const record = plotTableRecords[0]

  await page.goto(Urls.records)
  await page
    .locator(`[data-testid="${TestId.records.cellNodeDef('cluster_id')}"][data-value="${record.cluster_id}"]`)
    .first()
    .dblclick()
  await expect(page.getByTestId(TestId.surveyForm.surveyForm)).toBeVisible()

  const recordPath = new URL(page.url()).pathname
  await page.goto(`${recordPath}?locked=true`)
  await expect(page.getByTestId(TestId.surveyForm.surveyForm)).toBeVisible()
  await expect(page.getByTestId(TestId.surveyForm.tableImportExportBtn(plot.name))).toHaveCount(0)

  await insertSampleSurvey({
    userEmail: testUser.email,
    name: generateSurveyName(testInfo.parallelIndex),
    label: 'Enumerate plot table',
    withExpressions: false,
    records: [record],
    plotRenderAsTable: true,
    plotTableWithoutTree: true,
    enumeratePlot: true,
  })
  await page.goto(Urls.records)
  await page
    .locator(`[data-testid="${TestId.records.cellNodeDef('cluster_id')}"][data-value="${record.cluster_id}"]`)
    .first()
    .dblclick()
  await expect(page.getByTestId(TestId.surveyForm.surveyForm)).toBeVisible()
  await unlockRecord(page)
  await expect(page.getByTestId(TestId.surveyForm.tableImportExportBtn(plot.name))).toHaveCount(0)
})