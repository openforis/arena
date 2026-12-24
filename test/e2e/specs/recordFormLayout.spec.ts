import type { Locator } from '@playwright/test'

import { DB } from '@openforis/arena-server'

import { TestId } from '@webapp/utils/testId'
import { expect, test, TestSurvey } from '../fixtures'
import { cluster, clusterImage } from '../fixtures/seed/sampleSurveyModel'
import { FormDesigner } from '../helpers/formDesigner'
import { RecordForm } from '../helpers/recordForm'
import { Urls } from '../helpers/urls'

type Position = { x: number; y: number; h?: number }

const { cluster_id, cluster_decimal, cluster_date, cluster_time, cluster_boolean, cluster_coordinate } =
  cluster.children

// tall image on the left, with other attributes beside its top and its bottom
const positionByName: Record<string, Position> = {
  [clusterImage.name]: { x: 0, y: 0, h: 5 },
  [cluster_id.name]: { x: 1, y: 0 },
  [cluster_decimal.name]: { x: 1, y: 3 },
  [cluster_date.name]: { x: 2, y: 3 },
  [cluster_boolean.name]: { x: 1, y: 4 }, // read-only and hidden
  [cluster_time.name]: { x: 0, y: 5 },
  [cluster_coordinate.name]: { x: 0, y: 6, h: 2 },
  cluster_country: { x: 0, y: 8 },
  cluster_region: { x: 1, y: 8 },
  cluster_province: { x: 2, y: 8 },
}

const setClusterLayout = async (survey: TestSurvey) => {
  const table = `survey_${survey.id}.node_def`
  const uuidByName: Record<string, string> = {}
  for (const { uuid, name } of await DB.any(`SELECT uuid, props ->> 'name' AS name FROM ${table}`)) {
    uuidByName[name] = uuid
  }
  const layoutChildren = Object.entries(positionByName).map(([name, { x, y, h = 1 }]) => ({
    i: uuidByName[name],
    x,
    y,
    w: 1,
    h,
  }))
  await DB.none(
    `UPDATE ${table}
    SET props = jsonb_set(props, '{layout,0}', (props #> '{layout,0}') || $1::jsonb)
    WHERE props ->> 'name' = $2`,
    [{ columnsNo: 3, layoutChildren }, cluster.name]
  )
  await DB.none(`UPDATE ${table} SET props = props || $1::jsonb WHERE props ->> 'name' = $2`, [
    { readOnly: true, hidden: true },
    cluster_boolean.name,
  ])
}

const getTop = async (locator: Locator) => (await locator.boundingBox())?.y ?? Number.NaN

const getTopsRelativeToImage = async (nodeDefWrapper: (name: string) => Locator, names: string[]) => {
  const imageTop = await getTop(nodeDefWrapper(clusterImage.name))
  const tops: number[] = []
  for (const name of names) tops.push((await getTop(nodeDefWrapper(name))) - imageTop)
  return tops
}

test.describe('Record form layout', () => {
  test.use({ sampleSurveyOptions: { withClusterImage: true, clusterImagePreviewShown: true, withExpressions: false } })

  test('keeps the attributes beside a tall one where they are in the form designer', async ({ page, sampleSurvey }) => {
    await setClusterLayout(sampleSurvey)
    const names = [cluster_id.name, cluster_decimal.name, cluster_date.name, cluster_time.name]

    const designer = new FormDesigner(page)
    await designer.goto()
    await expect(designer.nodeDefWrapper(clusterImage.name)).toBeVisible()
    const designerTops = await getTopsRelativeToImage((name) => designer.nodeDefWrapper(name), names)

    await page.goto(Urls.records)
    await page.getByTestId(TestId.records.addBtn).click()
    const recordForm = new RecordForm(page)
    await expect(recordForm.nodeDefWrapper(clusterImage.name)).toBeVisible()
    await expect(page.getByTestId(TestId.surveyForm.nodeDefWrapper(cluster_boolean.name))).toHaveCount(0)
    const entryTops = await getTopsRelativeToImage((name) => recordForm.nodeDefWrapper(name), names)

    // rows are 75px high in the form designer, 80px in the data entry form
    const toRows = (tops: number[], rowHeight: number) => tops.map((top) => Math.round(top / rowHeight))
    expect(toRows(designerTops, 75)).toEqual([0, 3, 3, 5])
    expect(toRows(entryTops, 80)).toEqual([0, 3, 3, 5])
  })
})

test.describe('Form designer layout', () => {
  test.use({ sampleSurveyOptions: { withClusterImage: true } })

  test('keeps the inputs inside the border of their item', async ({ page, sampleSurvey: _ }) => {
    const designer = new FormDesigner(page)
    await designer.goto()
    const getBottom = async (locator: Locator) => {
      const { y, height } = (await locator.boundingBox())!
      return y + height
    }
    const inputs = {
      [clusterImage.name]: '.survey-form__node-def-file button',
      [cluster_decimal.name]: 'input',
      cluster_country: '.dropdown__control',
    }
    for (const [name, selector] of Object.entries(inputs)) {
      const item = page.locator('.react-grid-item').filter({ has: designer.nodeDefWrapper(name) })
      expect(await getBottom(item.locator(selector).first())).toBeLessThan(await getBottom(item))
    }
  })
})
