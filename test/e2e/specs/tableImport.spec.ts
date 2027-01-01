import type { Page } from '@playwright/test'

import { FileFormats } from '@core/fileFormats'
import { toFileContent } from '@test/utils/flatDataImportTestUtils'
import { TestId } from '@webapp/utils/testId'
import { expect, generateSurveyName, test } from '../fixtures'
import { insertSampleSurvey } from '../fixtures/seed/sampleSurvey'
import { plot, sampleRecords, tree } from '../fixtures/seed/sampleSurveyModel'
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
  await page.getByTestId(TestId.surveyForm.tableImportBtn(plot.name)).click()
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

test('shows the Import menu on an editable plot table', async ({ page, sampleSurvey: _ }) => {
  await openRecord(page, sampleRecords[0].cluster_id, { unlock: true })
  const importBtn = page.getByTestId(TestId.surveyForm.tableImportBtn('plot'))
  await expect(importBtn).toHaveText('Import')
  await importBtn.click()
  await expect(page.getByRole('menuitem', { name: 'Download template (CSV)' })).toBeVisible()
  await expect(page.getByRole('menuitem', { name: 'Delete selected rows' })).toHaveCount(0)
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

test('shows the details of the validation errors', async ({ page, sampleSurvey: _ }) => {
  await openRecord(page, plotTableRecords[0].cluster_id, { unlock: true })
  await openPlotImportDialog(page)
  await selectImportFile({
    page,
    rows: [
      ['plot_id', 'plot_text'],
      ['99', 'First row'],
      ['99', 'Duplicate row'],
    ],
  })
  await page.getByRole('button', { name: 'Validate file' }).click()
  await expect(page.getByText('1 errors')).toBeVisible({ timeout: jobTimeout })

  const errorsPanel = page.locator('.survey-form__table-import-dialog .app-job-monitor__job-errors')
  await expect(errorsPanel.getByText('Duplicate key plot_id=99: this key is already used on row 2.')).toBeVisible()
  const confirmBtn = page.getByTestId(TestId.surveyForm.tableImportConfirmBtn)
  await expect(confirmBtn).toBeDisabled()
  await expect(confirmBtn).toBeInViewport()
})

test.describe('nested table', () => {
  const record = { ...sampleRecords[0], trees: sampleRecords[0].trees.slice(0, 1) }
  test.use({
    sampleSurveyOptions: {
      withExpressions: false,
      records: [record],
      plotRenderAsTable: false,
      plotTableWithoutTree: false,
    },
  })

  test('imports rows into a table inside a multiple entity', async ({ page, sampleSurvey: _ }) => {
    const recordForm = new RecordForm(page)
    const treeDataRows = page.getByTestId(/^tree-row-\d+$/)

    await openRecord(page, record.cluster_id, { unlock: true })
    await recordForm.gotoPage(plot.name)
    await expect(treeDataRows).toHaveCount(1)

    await page.getByTestId(TestId.surveyForm.tableImportBtn(tree.name)).click()
    await page.getByRole('menuitem', { name: 'Import data' }).click()
    await selectImportFile({
      page,
      rows: [
        ['tree_id', 'tree_dec_1'],
        ['99', '12.5'],
      ],
    })
    await page.getByRole('button', { name: 'Validate file' }).click()
    await expect(page.getByText('1 to add')).toBeVisible({ timeout: jobTimeout })

    await page.getByTestId(TestId.surveyForm.tableImportConfirmBtn).click()
    await expect(page.locator('.survey-form__table-import-dialog')).toBeHidden({ timeout: jobTimeout })
    await recordForm.waitForHeaderLoader()
    await recordForm.gotoPage(plot.name)
    await expect(treeDataRows).toHaveCount(2, { timeout: jobTimeout })
  })
})

test('deletes selected rows after confirmation', async ({ page, sampleSurvey: _ }) => {
  const record = plotTableRecords[0]

  await openRecord(page, record.cluster_id, { unlock: true })

  const plotRows = plotDataRows(page)
  const plotRowsBefore = await plotRows.count()
  expect(plotRowsBefore).toBeGreaterThan(0)

  await expect(plotDataRows(page)).toHaveCount(1)
  const selectAll = page.getByTestId(TestId.surveyForm.tableSelectAll(plot.name))
  const selectionCount = page.getByTestId(TestId.surveyForm.tableSelectionCount(plot.name))
  const deleteBtn = page.getByTestId(TestId.surveyForm.tableDeleteSelectedBtn(plot.name))
  await expect(deleteBtn).toHaveCount(0)

  const firstCell = plotRows.first().locator('> *').first()
  await expect(firstCell.getByTestId(TestId.surveyForm.tableRowCheckbox(plot.name, 0))).toBeVisible()

  await selectAll.click()
  await expect(selectionCount).toHaveText('1 selected')
  await page.getByTestId(TestId.surveyForm.tableClearSelectionBtn(plot.name)).click()
  await expect(selectionCount).toHaveCount(0)
  await expect(deleteBtn).toHaveCount(0)

  await selectAll.click()
  await expect(deleteBtn).toBeEnabled()
  await deleteBtn.click()
  await expect(page.getByText(`Delete ${1} selected rows?`)).toBeVisible()
  await page.getByTestId(TestId.surveyForm.tableDeleteConfirmBtn).click()
  await new RecordForm(page).waitForHeaderLoader()
  await expect(plotRows).toHaveCount(plotRowsBefore - 1, { timeout: jobTimeout })
  await expect(deleteBtn).toHaveCount(0)
})

test.describe('table with a minimum count', () => {
  const record = { ...sampleRecords[0], trees: sampleRecords[0].trees.slice(0, 2) }
  test.use({
    sampleSurveyOptions: {
      withExpressions: false,
      records: [record],
      plotRenderAsTable: false,
      plotTableWithoutTree: false,
      treeMinCount: 1,
    },
  })

  test('prevents deleting rows below the minimum count', async ({ page, sampleSurvey: _ }) => {
    const recordForm = new RecordForm(page)
    const treeDataRows = page.getByTestId(/^tree-row-\d+$/)
    const selectAll = page.getByTestId(TestId.surveyForm.tableSelectAll(tree.name))
    const deleteBtn = page.getByTestId(TestId.surveyForm.tableDeleteSelectedBtn(tree.name))

    await openRecord(page, record.cluster_id, { unlock: true })
    await recordForm.gotoPage(plot.name)
    await expect(treeDataRows).toHaveCount(2)

    await selectAll.click()
    await expect(deleteBtn).toBeDisabled()
    await deleteBtn.locator('..').hover()
    await expect(page.getByRole('tooltip')).toHaveText('Minimum number of rows in this table: 1')

    await page.getByTestId(TestId.surveyForm.tableRowCheckbox(tree.name, 0)).click()
    await expect(deleteBtn).toBeEnabled()
    await deleteBtn.click()
    await page.getByTestId(TestId.surveyForm.tableDeleteConfirmBtn).click()
    await recordForm.waitForHeaderLoader()
    await recordForm.gotoPage(plot.name)
    await expect(treeDataRows).toHaveCount(1, { timeout: jobTimeout })
    await expect(selectAll).toHaveCount(0)
  })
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
  await expect(page.getByTestId(TestId.surveyForm.tableImportBtn(plot.name))).toHaveCount(0)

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
  await expect(page.getByTestId(TestId.surveyForm.tableImportBtn(plot.name))).toHaveCount(0)
})
