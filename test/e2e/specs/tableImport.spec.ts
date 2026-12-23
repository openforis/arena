import { expect, test } from '../fixtures'
import { sampleRecords } from '../fixtures/seed/sampleSurveyModel'
import { openRecord } from '../helpers/records'
import { TestId } from '@webapp/utils/testId'

test.use({ sampleSurveyOptions: { withExpressions: false, records: sampleRecords } })

test('shows Import / Export on an editable plot table', async ({ page, sampleSurvey: _ }) => {
  await openRecord(page, sampleRecords[0].cluster_id, { unlock: true })
  await page.getByTestId(TestId.surveyForm.tableImportExportBtn('plot')).click()
  await expect(page.getByRole('menuitem', { name: 'Download template (CSV)' })).toBeVisible()
})