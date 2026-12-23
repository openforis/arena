import type { ArenaUuid } from '@openforis/arena-core'

import * as User from '@core/user/user'
import { db } from '@server/db/db'
import * as UserRepository from '@server/modules/user/repository/userRepository'

const surveyId = 987654
const otherSurveyId = 987655

describe('Users prefs: survey removal', () => {
  let userUuid: ArenaUuid

  beforeAll(async () => {
    const name = `prefs_survey_delete_${Date.now()}`
    const prefs = {
      [User.keysPrefs.surveys]: {
        [User.keysPrefs.current]: surveyId,
        [surveyId]: { cycle: '0' },
        [otherSurveyId]: { cycle: '0' },
      },
    }
    userUuid = await db.one(
      `INSERT INTO "user" (name, email, status, prefs) VALUES ($1, $2, '${User.userStatus.ACCEPTED}', $3::jsonb)
      RETURNING uuid`,
      [name, `${name}@openforis-arena.org`, JSON.stringify(prefs)],
      (row: { uuid: ArenaUuid }) => row.uuid
    )
  })

  afterAll(async () => {
    await db.none('DELETE FROM "user" WHERE uuid = $1', [userUuid])
  })

  test('survey id passed as a number clears the current survey and the survey prefs', async () => {
    await UserRepository.deleteUsersPrefsSurvey(surveyId)

    const surveysPrefs = await db.one(
      `SELECT prefs -> '${User.keysPrefs.surveys}' AS res FROM "user" WHERE uuid = $1`,
      [userUuid],
      (row) => row.res
    )
    expect(surveysPrefs[User.keysPrefs.current]).toBeNull()
    expect(surveysPrefs[surveyId]).toBeUndefined()
    expect(surveysPrefs[otherSurveyId]).toEqual({ cycle: '0' })
  })
})
