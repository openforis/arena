import { Schemata } from '@common/model/db'
import * as Survey from '@core/survey/survey'
import * as User from '@core/user/user'
import { db } from '@server/db/db'
import * as SurveyManager from '@server/modules/survey/manager/surveyManager'
import { getContextUser } from '../config/context'

const insertSurvey = async (label: string): Promise<number> => {
  const user = getContextUser()
  const name = `stale_schema_${label}_${Date.now()}`
  const survey = await SurveyManager.insertSurvey({
    user,
    surveyInfo: Survey.newSurvey({ ownerUuid: User.getUuid(user), name, label: name, languages: ['en'] }),
    updateUserPrefs: false,
  })
  return Survey.getId(survey)
}

const schemaExists = (schemaName: string): Promise<boolean> =>
  db.one(`SELECT EXISTS (SELECT 1 FROM pg_namespace WHERE nspname = $1) AS res`, [schemaName], (row) => row.res)

describe('Stale survey schemas cleanup', () => {
  let survivingSurveyId: number

  afterAll(async () => {
    if (survivingSurveyId) {
      await SurveyManager.deleteSurvey(survivingSurveyId)
    }
  })

  test('drops the schemas of surveys that no longer exist, keeping the others', async () => {
    survivingSurveyId = await insertSurvey('surviving')
    const staleSurveyId = await insertSurvey('stale')
    // simulate a failed creation: survey row deleted while its schemas are still there
    await db.none(`CREATE SCHEMA IF NOT EXISTS ${Schemata.getSchemaSurveyRdb(staleSurveyId)}`)
    await db.none('DELETE FROM survey WHERE id = $1', [staleSurveyId])
    expect(await schemaExists(Schemata.getSchemaSurvey(staleSurveyId))).toBe(true)

    const deletedSurveyIds = await SurveyManager.deleteStaleSurveySchemas()

    // the survey id is a string at runtime (bigint column)
    expect(deletedSurveyIds).toContain(Number(staleSurveyId))
    expect(deletedSurveyIds).not.toContain(Number(survivingSurveyId))
    expect(await schemaExists(Schemata.getSchemaSurvey(staleSurveyId))).toBe(false)
    expect(await schemaExists(Schemata.getSchemaSurveyRdb(staleSurveyId))).toBe(false)
    expect(await schemaExists(Schemata.getSchemaSurvey(survivingSurveyId))).toBe(true)
  })

  test('drops a stale survey RDB schema left alone', async () => {
    const staleSurveyId = await insertSurvey('stale_rdb_only')
    await SurveyManager.deleteSurvey(staleSurveyId)
    await db.none(`CREATE SCHEMA ${Schemata.getSchemaSurveyRdb(staleSurveyId)}`)

    const deletedSurveyIds = await SurveyManager.deleteStaleSurveySchemas()

    expect(deletedSurveyIds).toContain(Number(staleSurveyId))
    expect(await schemaExists(Schemata.getSchemaSurveyRdb(staleSurveyId))).toBe(false)
  })
})
