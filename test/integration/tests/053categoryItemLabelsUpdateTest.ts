import type { ArenaUuid } from '@openforis/arena-core'

import * as ActivityLog from '@common/activityLog/activityLog'
import * as ActivityLogCategories from '@common/activityLog/activityLogCategories'
import { Schemata } from '@common/model/db'
import * as ProcessUtils from '@core/processUtils'
import * as Category from '@core/survey/category'
import * as CategoryItem from '@core/survey/categoryItem'
import * as Survey from '@core/survey/survey'
import { uuidv4 } from '@core/uuid'
import { db, type DbClient } from '@server/db/db'
import * as ActivityLogRepository from '@server/modules/activityLog/repository/activityLogRepository'
import * as AuthMiddleware from '@server/modules/auth/authApiMiddleware'
import * as CategoryApi from '@server/modules/category/api/categoryApi'
import * as CategoryItemLabelsManager from '@server/modules/category/manager/categoryItemLabelsManager'
import * as CategoryManager from '@server/modules/category/manager/categoryManager'
import * as SurveyManager from '@server/modules/survey/manager/surveyManager'
import * as SurveyRepository from '@server/modules/survey/repository/surveyRepository'
import { getContextUser } from '@test/integration/config/context'
import { createFakeResponse } from '@test/unit/utils/fakeExpress'
import { expectEditPermissionOnly } from '@test/utils/routePermissionTestUtils'
import { collectRoutes } from '@test/utils/routeUtils'
import * as SB from '@test/utils/surveyBuilder'

const COLORS = ['Red', 'Green', 'Blue', 'Yellow', 'Black', 'White', 'Grey', 'Orange', 'Pink']

describe('Category item labels update (053)', () => {
  let user: any
  const colors = SB.category('colors')
    .levels('color')
    .items(...COLORS.map((label, index) => SB.categoryItem(String(index + 1)).label(label)))
  let surveyId: number
  let categoryUuid: ArenaUuid
  let uuidByCode: Map<string, ArenaUuid>

  const update = (items: unknown) => CategoryItemLabelsManager.updateItemsLabels({ user, surveyId, items })

  const fetchStoredProps = (itemUuid: ArenaUuid): Promise<{ props: any; props_draft: any }> =>
    db.one(`SELECT props, props_draft FROM ${Schemata.getSchemaSurvey(surveyId)}.category_item WHERE uuid = $1`, [
      itemUuid,
    ])

  const countLabelActivities = async (itemUuid: ArenaUuid): Promise<number> => {
    const activities = await ActivityLogRepository.fetchSimple({ surveyId, limit: 1000, offset: 0 })
    return activities.filter(
      (activity: any) =>
        activity.type === ActivityLog.type.categoryItemPropUpdate &&
        activity.content?.uuid === itemUuid &&
        activity.content?.key === 'labels'
    ).length
  }

  const expectInvalid = async (items: unknown, reason: string) => {
    await expect(update(items)).rejects.toMatchObject({
      key: 'appErrors:categoryItemLabelsInvalid',
      params: { reason },
      statusCode: 400,
    })
  }

  beforeAll(async () => {
    user = getContextUser()
    // published (buildAndStore publishes): the labels are in props
    const survey = await SB.survey(user, SB.entity('root', SB.attribute('root_key').key()))
      .categories(colors)
      .buildAndStore()
    surveyId = Survey.getId(survey)
    await SurveyManager.updateSurveyProp(user, surveyId, Survey.infoKeys.languages, ['en', 'fr'])
    categoryUuid = colors.build().category.uuid
    uuidByCode = new Map(
      colors.build().items.map((item: any) => [CategoryItem.getCode(item), CategoryItem.getUuid(item)])
    )
  })

  afterAll(async () => {
    await SurveyManager.deleteSurvey(surveyId, {})
  })

  test('writes only the language, in the draft props of a published survey', async () => {
    const itemUuid = uuidByCode.get('1') as string
    // the language change made the survey draft: start from a published, not draft survey
    await db.none('UPDATE survey SET draft = false WHERE id = $1', [surveyId])
    const activitiesBefore = await countLabelActivities(itemUuid)

    const answer = await update([{ itemUuid, lang: 'fr', text: 'Rouge', expectedText: null }])

    expect(answer.applied).toEqual([{ itemUuid, lang: 'fr' }])
    expect(answer.conflicts).toEqual([])
    expect(answer.categories.map((category: any) => Category.getUuid(category))).toEqual([categoryUuid])
    const { props, props_draft } = await fetchStoredProps(itemUuid)
    expect(props.labels).toEqual({ en: 'Red' })
    expect(props_draft.labels).toEqual({ en: 'Red', fr: 'Rouge' })
    const surveyInfo = await SurveyRepository.fetchSurveyById({ surveyId, draft: true })
    expect(Survey.isDraft(surveyInfo)).toBe(true)
    const activityLogged = ActivityLogCategories.isActivityTypeLogged({
      activityType: ActivityLog.type.categoryItemPropUpdate,
      disabled: ProcessUtils.ENV.activityLogDisabled,
      categories: ProcessUtils.ENV.activityLogCategories,
    })
    const expectedActivities = activityLogged ? 1 : 0
    expect((await countLabelActivities(itemUuid)) - activitiesBefore).toBe(expectedActivities)
  })

  test('a changed label is a conflict with the current text; the other items still apply', async () => {
    const green = uuidByCode.get('2') as string
    const blue = uuidByCode.get('3') as string
    // typed by hand after the proposal
    await CategoryManager.updateItemProp(user, surveyId, categoryUuid, green, CategoryItem.keysProps.labels, {
      en: 'Green',
      fr: 'Vert',
    })

    const answer = await update([
      { itemUuid: green, lang: 'fr', text: 'Verte', expectedText: null },
      { itemUuid: blue, lang: 'fr', text: 'Bleu', expectedText: null },
    ])

    expect(answer.conflicts).toEqual([{ itemUuid: green, lang: 'fr', reason: 'valueChanged', currentText: 'Vert' }])
    expect(answer.applied).toEqual([{ itemUuid: blue, lang: 'fr' }])
    expect((await fetchStoredProps(green)).props_draft.labels.fr).toBe('Vert')
    expect((await fetchStoredProps(blue)).props_draft.labels.fr).toBe('Bleu')
  })

  test('the expected text matches the current one: the label is replaced', async () => {
    const yellow = uuidByCode.get('4') as string
    await update([{ itemUuid: yellow, lang: 'fr', text: 'Jaune', expectedText: null }])
    const answer = await update([{ itemUuid: yellow, lang: 'fr', text: 'Jaune vif', expectedText: 'Jaune' }])
    expect(answer.applied).toEqual([{ itemUuid: yellow, lang: 'fr' }])
    expect((await fetchStoredProps(yellow)).props_draft.labels).toEqual({ en: 'Yellow', fr: 'Jaune vif' })
  })

  test('a blank label still matches a null expected text', async () => {
    const black = uuidByCode.get('5') as string
    await CategoryManager.updateItemProp(user, surveyId, categoryUuid, black, CategoryItem.keysProps.labels, {
      en: 'Black',
      fr: '  ',
    })
    const answer = await update([{ itemUuid: black, lang: 'fr', text: 'Noir', expectedText: null }])
    expect(answer.applied).toEqual([{ itemUuid: black, lang: 'fr' }])
  })

  test('writes several labels with one UPDATE statement, and two languages of one item both stay', async () => {
    const [orange, pink] = ['8', '9'].map((code) => uuidByCode.get(code) as string)
    // counts the UPDATE statements of the transaction
    let updates = 0
    const countingClient = {
      tx: (callback: (tx: any) => Promise<any>) =>
        db.tx((tx: any) =>
          callback(
            new Proxy(tx, {
              get: (target, prop) => {
                const member = target[prop]
                if (typeof member !== 'function') return member
                return (query: unknown, ...args: unknown[]) => {
                  if (typeof query === 'string' && /^\s*UPDATE .*category_item/i.test(query)) updates += 1
                  return member.call(target, query, ...args)
                }
              },
            })
          )
        ),
    }
    const answer = await CategoryItemLabelsManager.updateItemsLabels(
      {
        user,
        surveyId,
        items: [
          { itemUuid: orange, lang: 'fr', text: 'Orange', expectedText: null },
          { itemUuid: pink, lang: 'fr', text: 'Rose', expectedText: null },
          { itemUuid: pink, lang: 'en', text: 'Pink!', expectedText: 'Pink' },
        ],
      },
      countingClient as unknown as DbClient
    )
    expect(answer.conflicts).toEqual([])
    expect(answer.applied).toHaveLength(3)
    expect(updates).toBe(1)
    expect((await fetchStoredProps(pink)).props_draft.labels).toEqual({ en: 'Pink!', fr: 'Rose' })
    expect((await fetchStoredProps(orange)).props_draft.labels).toEqual({ en: 'Orange', fr: 'Orange' })
  })

  test('the items route returns at most the requested limit', async () => {
    const route = collectRoutes(CategoryApi.init).find(
      ({ method, path }) => method === 'get' && path === '/survey/:surveyId/categories/:categoryUuid/items'
    )
    const fetchCount = async (query: object) => {
      const res = createFakeResponse()
      await route?.handlers[1]({ params: { surveyId: String(surveyId), categoryUuid }, query, body: {}, user }, res)
      return Object.keys(res.body.items).length
    }
    expect(await fetchCount({ draft: 'true' })).toBe(COLORS.length)
    expect(await fetchCount({ draft: 'true', limit: '3' })).toBe(3)
  })

  test('a deleted item is an itemMissing conflict, not an error', async () => {
    const missing = uuidv4()
    const answer = await update([{ itemUuid: missing, lang: 'fr', text: 'Blanc', expectedText: null }])
    expect(answer).toEqual({
      applied: [],
      conflicts: [{ itemUuid: missing, lang: 'fr', reason: 'itemMissing', currentText: null }],
      categories: [],
    })
  })

  test('refuses a malformed request with its reason', async () => {
    const white = uuidByCode.get('6') as string
    const valid = { itemUuid: white, lang: 'fr', text: 'Blanc', expectedText: null }
    await expectInvalid(null, 'items')
    await expectInvalid([], 'items')
    await expectInvalid(
      Array.from({ length: 201 }, () => valid),
      'items'
    )
    await expectInvalid(['x'], 'item')
    await expectInvalid([{ ...valid, itemUuid: 'abc' }], 'item')
    await expectInvalid([{ ...valid, lang: 'de' }], 'lang')
    await expectInvalid([{ ...valid, text: '   ' }], 'text')
    await expectInvalid([{ ...valid, text: 'x'.repeat(2001) }], 'text')
    await expectInvalid([{ ...valid, expectedText: 3 }], 'expectedText')
    await expectInvalid([valid, { ...valid, text: 'Blanche' }], 'duplicate')
    // nothing was written
    expect((await fetchStoredProps(white)).props_draft?.labels?.fr).toBeUndefined()
  })

  test('an uppercase item uuid applies and is answered lower-cased; upper/lower duplicates are rejected', async () => {
    const grey = uuidByCode.get('7') as string
    const upper = grey.toUpperCase()
    await expectInvalid(
      [
        { itemUuid: upper, lang: 'fr', text: 'Gris', expectedText: null },
        { itemUuid: grey, lang: 'fr', text: 'Grise', expectedText: null },
      ],
      'duplicate'
    )
    const answer = await update([{ itemUuid: upper, lang: 'fr', text: 'Gris', expectedText: null }])
    expect(answer.applied).toEqual([{ itemUuid: grey, lang: 'fr' }])
    expect((await fetchStoredProps(grey)).props_draft.labels.fr).toBe('Gris')
  })

  test('the route requires the survey edit permission and reads the items from the body', async () => {
    const white = uuidByCode.get('6') as string
    const route = collectRoutes(CategoryApi.init).find(
      ({ method, path }) => method === 'put' && path === '/survey/:surveyId/categories/items/labels'
    )
    expect(route?.handlers[0]).toBe(AuthMiddleware.requireSurveyEditPermission)
    await expectEditPermissionOnly({ routes: [route], admin: user, surveyId })

    // the route is part of the assistant: it needs the AI features on, for the server and for the user
    const aiOn = jest.replaceProperty(ProcessUtils.ENV, 'aiFeaturesEnabled', true)
    const aiUser = { ...user, prefs: { ai: { accessLevel: 2, featureToggles: { assistantDesign: true } } } }
    const res = createFakeResponse()
    const badRes = createFakeResponse()
    try {
      const items = [{ itemUuid: white, lang: 'fr', text: 'Blanc', expectedText: null }]
      const params = { surveyId: String(surveyId) }
      await route?.handlers[1]({ params, query: {}, body: { items }, user: aiUser }, res)
      await route?.handlers[1]({ params, query: {}, body: { items: [] }, user: aiUser }, badRes)
    } finally {
      aiOn.restore()
    }
    expect(res.body.applied).toEqual([{ itemUuid: white, lang: 'fr' }])

    expect(badRes.statusCode).toBe(400)
    expect(badRes.body).toEqual({
      status: 'error',
      key: 'appErrors:categoryItemLabelsInvalid',
      params: { reason: 'items' },
    })
  })
})
