import type { Page } from '@playwright/test'

import { getSchemaSurvey } from '@common/model/db/schemata'
import { db } from '@server/db/db'
import { TestId } from '@webapp/utils/testId'
import { expect, test } from '../fixtures'
import { cluster, sampleRecords, tree } from '../fixtures/seed/sampleSurveyModel'
import { getDropdown, selectDropdownItem } from '../helpers/dropdown'
import { Urls } from '../helpers/urls'
import { saveAreaScreenshot, savingWhatsNewScreenshots } from '../helpers/whatsNewScreenshots'

const { cluster_country, cluster_region, cluster_province } = cluster.children

const toggleViewOption = async ({ page, name }: { page: Page; name: string }) => {
  await page.getByRole('button', { name: 'View', exact: true }).click()
  await page.getByRole('menuitemcheckbox', { name, exact: true }).click()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('menuitemcheckbox', { name, exact: true })).toBeHidden()
}

const setAttributeCodeView = async ({ page, label, choice }: { page: Page; label: string; choice: string }) => {
  await page.getByRole('button', { name: new RegExp(`^Show ${label} as`) }).click()
  await page.getByRole('menuitemcheckbox', { name: choice, exact: true }).click()
  await expect(page.getByRole('button', { name: `Show ${label} as: ${choice}`, exact: true })).toBeVisible()
}

// "Include in records list" set on the attributes
const includeInRecordsList = async ({ surveyId, names }: { surveyId: number; names: string[] }) =>
  db.none(
    `UPDATE ${getSchemaSurvey(surveyId)}.node_def
     SET props = jsonb_set(props, '{layout}', COALESCE(props -> 'layout', '{}') || jsonb_build_object('0',
       COALESCE(props #> '{layout,0}', '{}') || '{"includedInMultipleEntitySummary": true}'))
     WHERE props ->> 'name' IN ($1:csv)`,
    [names]
  )

test.describe('Code view options', () => {
  test.use({ sampleSurveyOptions: { records: sampleRecords } })

  test('Data Explorer: labels, codes and labels, codes only', async ({ page, sampleSurvey: _ }) => {
    await page.goto(Urls.dataExplorer)
    await selectDropdownItem({ page, dropdown: getDropdown(page, TestId.entities.entitySelector), label: 'Cluster' })
    for (const { label } of [cluster_country, cluster_region, cluster_province]) {
      await page.locator('.attribute-selector', { hasText: label }).click()
    }
    const firstRowCells = page.locator('.table__data-rows .table__row').first().locator('.ellipsis')
    await expect(firstRowCells).toHaveText([/^country /, /^region /, /^province /])

    // a single attribute
    await setAttributeCodeView({ page, label: cluster_region.label, choice: 'Codes' })
    await expect(firstRowCells).toHaveText([/^country /, /^\d+$/, /^province /])
    await setAttributeCodeView({ page, label: cluster_region.label, choice: 'Default' })
    await expect(firstRowCells).toHaveText([/^country /, /^region /, /^province /])

    await toggleViewOption({ page, name: 'Show codes' })
    await expect(firstRowCells).toHaveCount(6)

    await toggleViewOption({ page, name: 'Show code labels' })
    await expect(firstRowCells).toHaveText([/^\d+$/, /^\d+$/, /^\d+$/])

    // at least one of codes and labels is always visible
    await page.getByRole('button', { name: 'View', exact: true }).click()
    await expect(page.getByRole('menuitemcheckbox', { name: 'Show codes', exact: true })).toBeDisabled()
  })

  test('Records: codes only and names, remembered after a reload', async ({ page, sampleSurvey }) => {
    await includeInRecordsList({ surveyId: sampleSurvey.id, names: [cluster_province.name] })
    await page.goto(Urls.records)
    const cell = page.getByTestId(TestId.records.cellNodeDef(cluster_province.name)).first()
    await expect(cell).toHaveText(/^province \d+ \(\d+\)$/)

    await toggleViewOption({ page, name: 'Show codes' })
    await expect(cell).toHaveText(/^province \d+$/)

    await toggleViewOption({ page, name: 'Show codes' })
    await toggleViewOption({ page, name: 'Show code labels' })
    await toggleViewOption({ page, name: 'Show names' })
    await page.reload()
    await expect(cell).toHaveText(/^\d+$/)
    await expect(page.getByText(cluster_province.name, { exact: true })).toBeVisible()

    // the choice of the single attribute wins over the View menu
    await setAttributeCodeView({ page, label: cluster_province.label, choice: 'Labels' })
    await page.reload()
    await expect(cell).toHaveText(/^province \d+$/)
  })
})

const describeWhatsNewScreenshots = savingWhatsNewScreenshots ? test.describe : () => undefined

describeWhatsNewScreenshots("What's new screenshots", () => {
  test.use({ sampleSurveyOptions: { records: sampleRecords }, viewport: { width: 1366, height: 800 } })

  // labels of the provinces of the sample records
  const provinceLabelByCode = { '000': 'Upper Valley', '002': 'Green Hills', '011': 'East Bay' }
  const shortLabelByName = { [cluster_region.name]: 'Region', [cluster_province.name]: 'Province' }

  const openCodeViewMenu = async ({ page, label }: { page: Page; label: string }) => {
    await page.getByRole('button', { name: new RegExp(`^Show ${label} as`) }).click()
    await expect(page.getByRole('menuitemcheckbox', { name: 'Codes and labels', exact: true })).toBeVisible()
    // the menu fades in
    await page.waitForFunction(() => document.getAnimations().every(({ playState }) => playState !== 'running'))
  }

  test('code view options: Data Explorer', async ({ page, sampleSurvey: _ }) => {
    const { tree_id, tree_species, tree_dec_1, tree_dec_2 } = tree.children
    await page.goto(Urls.dataExplorer)
    await selectDropdownItem({ page, dropdown: getDropdown(page, TestId.entities.entitySelector), label: 'Tree' })
    for (const { label } of [tree_id, tree_species, tree_dec_1, tree_dec_2]) {
      await page.locator('.attribute-selector', { hasText: label }).click()
    }
    await setAttributeCodeView({ page, label: tree_species.label, choice: 'Codes and labels' })
    await expect(page.locator('.table__data-rows')).toContainText('ALB/GLA')
    await openCodeViewMenu({ page, label: tree_species.label })
    await saveAreaScreenshot({
      page,
      locators: [page.locator('.data-query')],
      name: 'codeViewOptionsDataExplorer',
      maxHeight: 480,
    })
  })

  test('code view options: Records', async ({ page, sampleSurvey }) => {
    const schema = getSchemaSurvey(sampleSurvey.id)
    await includeInRecordsList({ surveyId: sampleSurvey.id, names: Object.keys(shortLabelByName) })
    for (const [name, label] of Object.entries(shortLabelByName)) {
      await db.none(
        `UPDATE ${schema}.node_def
         SET props = jsonb_set(props, '{labels,en}', to_jsonb($2::text)) WHERE props ->> 'name' = $1`,
        [name, label]
      )
    }
    for (const [code, label] of Object.entries(provinceLabelByCode)) {
      await db.none(
        `UPDATE ${schema}.category_item
         SET props = jsonb_set(props, '{labels,en}', to_jsonb($2::text)) WHERE props ->> 'code' = $1`,
        [code, label]
      )
    }
    await page.goto(Urls.records)
    await setAttributeCodeView({ page, label: 'Region', choice: 'Codes' })
    await setAttributeCodeView({ page, label: 'Province', choice: 'Labels' })
    await expect(page.getByTestId(TestId.records.cellNodeDef(cluster_province.name)).first()).toHaveText('Green Hills')
    await openCodeViewMenu({ page, label: 'Province' })
    await saveAreaScreenshot({
      page,
      locators: [page.locator('.table')],
      name: 'codeViewOptionsRecords',
      maxHeight: 280,
    })
  })
})
