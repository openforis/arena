import camelize from 'camelize'

import type { ArenaUser, ArenaUuid, UserTitle } from '@openforis/arena-core'
import { Objects } from '@openforis/arena-core'

import * as AuthGroup from '@core/auth/authGroup'
import * as StringUtils from '@core/stringUtils'
import * as Survey from '@core/survey/survey'
import * as User from '@core/user/user'
import * as UserAccessRequest from '@core/user/userAccessRequest'
import { DbOrder } from '@server/db'
import { db, DbClient } from '@server/db/db'
import * as DbUtils from '@server/db/dbUtils'
import {
  sqlPrefsParamIsObject,
  sqlPrefsParamWithoutServerOnlyKeys,
  sqlPrefsWithoutServerOnlyKeys,
} from '@server/modules/user/serverOnlyPrefs'

// never selected: the AI prefs (providers with their encrypted keys, usage; only the AI services read them) and the
// custom map layers (they may hold URL tokens; served only by the custom layers API), otherwise the users list would
// send them to the other members of a survey
const mapCustomLayersKey = `'${User.keysPrefs.mapCustomLayers}'`
const prefsField = `${sqlPrefsWithoutServerOnlyKeys('u.prefs')} - ${mapCustomLayersKey} AS prefs`
const hasProfilePictureField = 'u.profile_picture IS NOT NULL AS has_profile_picture'
const selectFields = ['uuid', 'name', 'email', prefsField, 'props', 'status', hasProfilePictureField]
const columnsCommaSeparated = selectFields.map(StringUtils.prependIfMissing('u.')).join(',')

const userSortBy = { email: 'email', name: 'name', lastLoginTime: 'last_login_time', status: 'status' }

const orderByFieldBySortBy = {
  [userSortBy.email]: 'email',
  [userSortBy.name]: 'name',
  [userSortBy.lastLoginTime]: 'status, last_login_time', // 'status' is used to group users that have accepted invitation, otherwise they have never logged in
  [userSortBy.status]: 'status',
}
// In sql queries, user table must be surrounded by "" e.g. "user"

const usersSearchCondition = `(u.email ILIKE $/search/ OR u.name ILIKE $/search/)`

const surveyCurrentJsonbPath = `'{${User.keysPrefs.surveys},${User.keysPrefs.current}}'`

// CREATE

export const importNewUser = (
  {
    surveyId,
    surveyCycleKey,
    name,
    uuid,
    email,
    password,
    status,
    title,
    profilePicture,
  }: {
    surveyId: number
    surveyCycleKey?: string
    name: string
    uuid: ArenaUuid
    email: string
    password: string
    status: string
    title: UserTitle
    profilePicture: Buffer | null
  },
  client: DbClient = db
) =>
  client.one(
    `
    INSERT INTO "user" AS u (uuid, email, name, password, status, prefs, props, profile_picture)
    VALUES ($1, $2, $3, $4, $5, $6::jsonb, $7::jsonb, $8)
    RETURNING ${columnsCommaSeparated}`,
    [
      uuid,
      email,
      name,
      password,
      status,
      User.newPrefs({ surveyId, surveyCycleKey }),
      User.newProps({ title }),
      profilePicture,
    ],
    camelize
  )

export const insertUser = (
  {
    email,
    password,
    status,
    name = null,
    title = null,
    profilePicture = null,
    surveyId = null,
    surveyCycleKey = null,
  }: {
    email: string
    password: string
    status: string
    name?: string
    title?: UserTitle
    profilePicture?: Buffer | null
    surveyId?: number
    surveyCycleKey?: string
  },
  client: DbClient = db
) =>
  client.one(
    `
    INSERT INTO "user" AS u (email, password, status, name, prefs, props, profile_picture)
    VALUES ($1, $2, $3, $4, $5::jsonb, $6::jsonb, $7)
    RETURNING ${columnsCommaSeparated}`,
    [
      email,
      password,
      status,
      name,
      User.newPrefs({ surveyId, surveyCycleKey }),
      User.newProps({ title }),
      profilePicture,
    ],
    camelize
  )

// READ

export const countUsers = ({ search = null }: { search?: string | null } = {}, client: DbClient = db) =>
  client.one(
    `
    SELECT count(*)
    FROM "user" u
    ${Objects.isEmpty(search) ? '' : `WHERE ${usersSearchCondition}`}
    `,
    { search: DbUtils.prepareParameterForFilter(search) },
    (row) => Number(row.count)
  )

export const countUsersBySurveyId = (surveyId: number, countSystemAdmins = false, client: DbClient = db) =>
  client.one(
    `
    SELECT count(*)
    FROM "user" u
      JOIN survey s
        ON s.id = $1
      JOIN auth_group_user gu
        ON gu.user_uuid = u.uuid
      JOIN auth_group g
        ON g.uuid = gu.group_uuid
        AND g.survey_uuid = s.uuid 
        AND g.name <> '${AuthGroup.groupNames.systemAdmin}'`,
    [surveyId, countSystemAdmins],
    (row) => Number(row.count)
  )

const _userSurveysSelect = `SELECT 
  gu.user_uuid AS user_uuid,
  STRING_AGG(
      (s.props || s.props_draft) ->> 'name' || ' (' || g.name || ')', 
      ', '
      ORDER BY s.props ->> 'name'
  ) AS surveys,
  MIN (ui.invited_date) AS invited_date
FROM survey s
  JOIN auth_group g ON g.survey_uuid = s.uuid
  JOIN auth_group_user gu ON g.uuid = gu.group_uuid
  LEFT JOIN user_invitation ui ON ui.survey_uuid = s.uuid AND ui.user_uuid = gu.user_uuid
GROUP BY gu.user_uuid`

const getUsersSelectQueryPrefix = ({ includeSurveys = false }: { includeSurveys?: boolean }) => `
  WITH us AS (
    SELECT DISTINCT ON(us.user_uuid)
      us.user_uuid, 
      us.date_created AS last_login_time
    FROM user_refresh_token us
    ORDER BY us.user_uuid, date_created DESC
  )
  ${includeSurveys ? `, user_surveys AS (${_userSurveysSelect})` : ''}
  `

const _usersSelectQuery = ({
  onlyAccepted = false,
  selectFields,
  search = null,
  sortBy = userSortBy.email,
  sortOrder = DbOrder.asc,
  includeSurveys = false,
}: {
  onlyAccepted?: boolean
  selectFields: string[]
  search?: string | null
  sortBy?: string | null
  sortOrder?: string | null
  includeSurveys?: boolean
}) => {
  // check sort by parameters
  const orderBy = orderByFieldBySortBy[sortBy] ?? 'email'
  const orderByDirection = DbOrder.normalize(sortOrder)
  const whereConditions = []
  if (onlyAccepted) {
    whereConditions.push(`u.status = '${User.userStatus.ACCEPTED}'`)
  }
  if (Objects.isNotEmpty(search)) {
    whereConditions.push(usersSearchCondition)
  }
  const whereClause = DbUtils.getWhereClause(...whereConditions)

  const finalSelectFields = [
    ...selectFields.map(StringUtils.prependIfMissing('u.')),
    DbUtils.selectDate('us.last_login_time', 'last_login_time'),
  ]
  if (includeSurveys) {
    finalSelectFields.push(
      `user_surveys.surveys AS surveys`,
      DbUtils.selectDate('user_surveys.invited_date', 'invited_date')
    )
  }
  const finalSelectFieldsJoint = finalSelectFields.join(', ')

  return `${getUsersSelectQueryPrefix({ includeSurveys })}
    SELECT ${finalSelectFieldsJoint},
      EXISTS (
        SELECT * 
          FROM auth_group_user 
          JOIN auth_group ON auth_group.uuid = auth_group_user.group_uuid 
        WHERE auth_group.name = '${AuthGroup.groupNames.systemAdmin}' 
          AND auth_group_user.user_uuid = u.uuid) 
      AS system_administrator,
      uar.props ->> '${UserAccessRequest.keysProps.country}' AS country,
      ${DbUtils.selectDate('uar.date_created', 'access_request_date')},
      (
        SELECT COUNT(*) 
        FROM survey s
        WHERE s.owner_uuid = u.uuid
          AND s.published
      ) AS surveys_count_published,
      (
        SELECT COUNT(*) 
        FROM survey s
        WHERE s.owner_uuid = u.uuid
          AND NOT s.published
      ) AS surveys_count_draft,
      (
        SELECT urp.uuid
        FROM user_reset_password urp
        WHERE urp.user_uuid = u.uuid
      ) AS reset_password_uuid
    FROM "user" u
    ${includeSurveys ? `LEFT JOIN user_surveys ON user_surveys.user_uuid = u.uuid` : ''}
    LEFT OUTER JOIN us
      ON us.user_uuid = u.uuid
    LEFT OUTER JOIN user_access_request uar
      ON uar.email = u.email
    ${whereClause}
    ORDER BY ${orderBy} ${orderByDirection} NULLS LAST`
}

export const fetchUsers = (
  {
    offset = 0,
    onlyAccepted = false,
    limit = null,
    search = null,
    sortBy = 'email',
    sortOrder = 'ASC',
  }: {
    offset?: number
    onlyAccepted?: boolean
    limit?: number | null
    search?: string | null
    sortBy?: string | null
    sortOrder?: string | null
  },
  client: DbClient = db
) =>
  client.map(
    `${_usersSelectQuery({ onlyAccepted, selectFields, search, sortBy, sortOrder })}
    LIMIT $/limit/
    OFFSET $/offset/`,
    {
      search: DbUtils.prepareParameterForFilter(search),
      limit: DbUtils.normalizeLimit(limit),
      offset: DbUtils.normalizeOffset(offset),
    },
    camelize
  )

export const fetchUsersIntoStream = ({ processor }: { processor: DbUtils.StreamProcessor }, client: DbClient = db) => {
  const select = _usersSelectQuery({
    selectFields: ['u.email', 'u.name', `u.props ->> '${User.keysProps.title}' AS title`, 'u.status'],
    includeSurveys: true,
  })
  return DbUtils.fetchQueryAsStream({ query: DbUtils.formatQuery(select, []), client, processor })
}

export const fetchUsersBySurveyId = (
  {
    surveyId,
    offset = 0,
    limit = null,
    includeSystemAdmins = false,
  }: { surveyId: number; offset?: number; limit?: number | null; includeSystemAdmins?: boolean },
  client: DbClient = db
) =>
  client.map(
    `${getUsersSelectQueryPrefix({ includeSurveys: false })}
    SELECT 
        ${columnsCommaSeparated},
        (SELECT iby.name FROM "user" iby WHERE ui.invited_by = iby.uuid) as invited_by,
        ui.invited_date,
        ${DbUtils.selectDate('us.last_login_time', 'last_login_time')}
    FROM "user" u
    JOIN survey s ON s.id = $1
    JOIN auth_group_user gu ON gu.user_uuid = u.uuid
    JOIN auth_group g
      ON g.uuid = gu.group_uuid
      AND (g.survey_uuid = s.uuid AND g.name <> '${AuthGroup.groupNames.systemAdmin}'
      ${includeSystemAdmins ? `OR g.name = '${AuthGroup.groupNames.systemAdmin}'` : ''})
    LEFT OUTER JOIN user_invitation ui
      ON u.uuid = ui.user_uuid
      AND s.uuid = ui.survey_uuid
      AND ui.removed_date is null
    LEFT OUTER JOIN us
      ON us.user_uuid = u.uuid
    GROUP BY u.uuid, g.name, ui.invited_by, ui.invited_date, us.last_login_time
    ORDER BY u.name
    LIMIT $2
    OFFSET $3`,
    [surveyId, DbUtils.normalizeLimit(limit), DbUtils.normalizeOffset(offset)],
    camelize
  )

export const fetchActiveUserUuidsWithPreferredSurveyId = (
  { surveyId }: { surveyId: number },
  client: DbClient = db
) => {
  return client.map(
    `SELECT u.uuid 
    FROM "user" u 
      JOIN user_refresh_token us
      ON 
        us.user_uuid = u.uuid
         -- fetch users with active sessions (interactions in the last hour)
        AND (us.date_created + INTERVAL '1 hour') > NOW() at time zone 'utc'
    WHERE prefs #>> ${surveyCurrentJsonbPath} = $1 
    GROUP BY u.uuid`,
    [surveyId],
    (row) => row.uuid
  )
}

export const fetchUserByUuidWithPassword = (uuid: ArenaUuid, client: DbClient = db) =>
  client.one(
    `
    SELECT ${columnsCommaSeparated}, u.password
    FROM "user" u
    WHERE u.uuid = $1`,
    [uuid],
    camelize
  )

export const fetchUserByUuid = (uuid: ArenaUuid, client: DbClient = db) =>
  client.oneOrNone(
    `
    SELECT ${columnsCommaSeparated}
    FROM "user" u
    WHERE u.uuid = $1`,
    [uuid],
    camelize
  )

export const fetchUserByEmail = (email: string, client: DbClient = db) =>
  client.oneOrNone(
    `
    SELECT ${columnsCommaSeparated}
    FROM "user" u
    WHERE u.email = $1`,
    [email],
    camelize
  )

export const fetchUserSurveysCount = (uuid: ArenaUuid, client: DbClient = db) =>
  client.one(
    `SELECT
      (SELECT COUNT(*) FROM survey s WHERE s.owner_uuid = $1 AND s.published)::int AS surveys_count_published,
      (SELECT COUNT(*) FROM survey s WHERE s.owner_uuid = $1 AND NOT s.published)::int AS surveys_count_draft`,
    [uuid],
    camelize
  )

export const fetchUserAndPasswordByEmail = (email: string, client: DbClient = db) =>
  client.oneOrNone(
    `
    SELECT ${columnsCommaSeparated}, password
    FROM "user" u
    WHERE u.email = $1`,
    [email],
    camelize
  )

export const fetchUserProfilePicture = (uuid: ArenaUuid, client: DbClient = db) =>
  client.one(
    `
    SELECT profile_picture
    FROM "user"
    WHERE uuid = $1`,
    [uuid],
    (row) => row.profile_picture
  )

export const expiredInvitationWhereCondition = `
  u.password IS NULL 
  AND u.status = '${User.userStatus.INVITED}'
  AND NOT EXISTS (
    SELECT * 
    FROM user_invitation ui
    WHERE ui.user_uuid = u.uuid AND invited_date >= NOW() - INTERVAL '1 WEEK' 
  )
  AND NOT EXISTS (
    SELECT * 
    FROM user_access_request uar
    WHERE uar.email = u.email AND uar.date_created >= NOW() - INTERVAL '1 WEEK'
  )`

export const fetchUsersWithExpiredInvitation = (client: DbClient = db) =>
  client.map(
    `
    SELECT ${columnsCommaSeparated}
    FROM "user" u
    WHERE ${expiredInvitationWhereCondition}`,
    [],
    camelize
  )

/**
 * Fetches the UUID of a system administrator who has completed the registration, preferring the one with the given email.
 */
export const fetchSystemAdministratorUuid = (
  { preferredEmail = null }: { preferredEmail?: string | null } = {},
  client: DbClient = db
): Promise<ArenaUuid | null> =>
  client.oneOrNone(
    `
    SELECT u.uuid
    FROM "user" u
    JOIN auth_group_user gu ON gu.user_uuid = u.uuid
    JOIN auth_group g
      ON g.uuid = gu.group_uuid
    WHERE g.name = $1
      AND u.status = $2
    ORDER BY u.email = $3 DESC NULLS LAST, u.email
    LIMIT 1
  `,
    [AuthGroup.groupNames.systemAdmin, User.userStatus.ACCEPTED, preferredEmail],
    (row) => row?.uuid ?? null
  )

/**
 * Fetches the emails of the system administrators who want to receive the specified notification
 * (by default, the notification of new access requests).
 */
export const fetchSystemAdministratorsEmail = (
  {
    notificationPref = User.keysPrefs.notifyOnUserAccessRequest,
    notifyByDefault = true,
  }: { notificationPref?: string; notifyByDefault?: boolean } = {},
  client: DbClient = db
) =>
  client.map(
    `
    SELECT u.email
    FROM "user" u
    JOIN auth_group_user gu ON gu.user_uuid = u.uuid
    JOIN auth_group g
      ON g.uuid = gu.group_uuid
    WHERE g.name = $1
      -- users who haven't set the pref (NULL) get the default
      AND COALESCE((u.prefs ->> $2)::boolean, $3) = true
  `,
    [AuthGroup.groupNames.systemAdmin, notificationPref, notifyByDefault],
    (row) => row.email
  )

export const countSystemAdministrators = (client: DbClient = db) =>
  client.one(
    `
    SELECT COUNT (*)
    FROM "user" u 
    JOIN auth_group_user gu ON gu.user_uuid = u.uuid
    JOIN auth_group g
      ON g.uuid = gu.group_uuid
    WHERE g.name = $1
  `,
    [AuthGroup.groupNames.systemAdmin],
    (row) => Number(row.count)
  )

// ==== UPDATE

export const updateUser = (
  {
    userUuid,
    name,
    email,
    profilePictureSet = false,
    profilePicture = null,
    props = {},
  }: {
    userUuid: ArenaUuid
    name: string
    email: string
    profilePictureSet?: boolean
    profilePicture?: Buffer | null
    props?: Record<string, any>
  },
  client: DbClient = db
) =>
  client.one(
    `
    UPDATE "user" u
    SET
    name = $1,
    email = $2,
    ${profilePictureSet ? 'profile_picture = $3,' : ``}
    props = $5::jsonb
    WHERE u.uuid = $4
    RETURNING ${columnsCommaSeparated}`,
    [name, email, profilePicture, userUuid, User.newProps({ ...props })],
    camelize
  )

/**
 * Updates the name of a user and adds the specified props to the existing ones.
 */
export const updateNameAndMergeProps = (
  { userUuid, name, props }: { userUuid: ArenaUuid; name: string; props: Record<string, unknown> },
  client: DbClient = db
) =>
  client.one(
    `
    UPDATE "user" u
    SET name = $1, props = COALESCE(u.props, '{}'::jsonb) || $3::jsonb
    WHERE u.uuid = $2
    RETURNING ${columnsCommaSeparated}`,
    [name, userUuid, User.newProps(props)],
    camelize
  )

export const updateNamePasswordAndStatus = (
  {
    userUuid,
    name,
    password,
    status,
    title,
    institution,
    country,
  }: {
    userUuid: ArenaUuid
    name: string
    password: string
    status: string
    title: UserTitle
    institution?: string
    country?: string
  },
  client: DbClient = db
) =>
  client.one(
    `
    UPDATE "user" u
    SET name = $1, password = $2, status = $3, props = COALESCE(u.props, '{}'::jsonb) || $5::jsonb
    WHERE u.uuid = $4
    RETURNING ${columnsCommaSeparated}`,
    [name, password, status, userUuid, User.newProps({ title, institution, country })],
    camelize
  )

export const updatePassword = (
  { userUuid, password }: { userUuid: ArenaUuid; password: string },
  client: DbClient = db
) =>
  client.one(
    `
    UPDATE "user" u
    SET password = $2
    WHERE u.uuid = $1
    RETURNING ${columnsCommaSeparated}`,
    [userUuid, password],
    camelize
  )

// ==== PREFS

/**
 * Merges the prefs of the user into the stored ones, without the server-only keys. Prefs that are not a JSON object
 * (an array, a scalar) are not applied, since they would turn the stored prefs into one for good.
 * mapCustomLayers is written only by the custom layers API: a stale copy sent by the client must not overwrite it.
 * @param user - User with the prefs to merge.
 * @returns The user.
 */
export const updateUserPrefs = (user: ArenaUser, client: DbClient = db) =>
  client.one(
    `
    UPDATE "user" u
    SET prefs = CASE WHEN ${sqlPrefsParamIsObject('$1')}
      THEN prefs || (${sqlPrefsParamWithoutServerOnlyKeys('$1')} - ${mapCustomLayersKey})
      ELSE prefs END
    WHERE u.uuid = $2
    RETURNING ${columnsCommaSeparated}`,
    // sent as JSON text, so that the database decides whether it is an object (an array would be sent as an SQL array)
    [JSON.stringify(User.getPrefs(user)), User.getUuid(user)],
    camelize
  )

export const deleteUsersPrefsSurvey = async (surveyId: number, client: DbClient = db) => {
  // Remove from surveys current pref
  await client.query(
    `
    UPDATE "user"
    SET prefs = jsonb_set(prefs, ${surveyCurrentJsonbPath}, 'null')
    WHERE prefs #>> ${surveyCurrentJsonbPath} = $1
  `,
    // compared with text: a number would be formatted as an integer literal (text = integer error)
    [String(surveyId)]
  )
  // Remove from surveys pref
  await client.query(`
    UPDATE "user"
    SET prefs = prefs #- '{${User.keysPrefs.surveys},${surveyId}}' #- '{${User.keysPrefs.mapCustomLayers},${surveyId}}'
`)
}

export const deleteUserPrefsSurvey = (
  { userUuid, surveyId }: { userUuid: ArenaUuid; surveyId: number },
  client: DbClient = db
) =>
  client.query(
    `
    UPDATE "user"
    SET prefs = jsonb_set(
      prefs #- ARRAY[$/surveysKey/, $/surveyId/]::text[],
      ${surveyCurrentJsonbPath},
      'null'
    )
    WHERE uuid = $/userUuid/
      AND prefs #>> ${surveyCurrentJsonbPath} = $/surveyId/
  `,
    {
      userUuid,
      surveysKey: User.keysPrefs.surveys,
      surveyId: String(surveyId),
    }
  )

/**
 * Removes the custom map layers a user added in a survey, whatever their current survey is.
 * @returns {Promise<object>} The query result.
 */
export const deleteUserMapCustomLayersSurvey = (
  { userUuid, surveyId }: { userUuid: ArenaUuid; surveyId: number },
  client: DbClient = db
) =>
  client.query(`UPDATE "user" SET prefs = prefs #- ARRAY[$/layersKey/, $/surveyId/]::text[] WHERE uuid = $/userUuid/`, {
    userUuid,
    layersKey: User.keysPrefs.mapCustomLayers,
    surveyId: String(surveyId),
  })

/**.
 * Sets survey cycle user pref to Survey.cycleOneKey if the preferred cycle is among the specified (deleted) ones
 *
 * @param surveyId
 * @param cycleKeysDeleted
 * @param client
 */
export const resetUsersPrefsSurveyCycle = async (
  surveyId: number,
  cycleKeysDeleted: string[],
  client: DbClient = db
) => {
  const surveyCyclePath = `'{${User.keysPrefs.surveys},${surveyId},${User.keysSurveyPrefs.cycle}}'`
  await client.query(
    `
      UPDATE "user" u
      SET prefs = jsonb_set(prefs, ${surveyCyclePath}, '"${Survey.cycleOneKey}"')
      WHERE prefs #>> ${surveyCyclePath} IN ($1:csv)
    `,
    [cycleKeysDeleted]
  )
}

export const deleteUser = (userUuid: ArenaUuid, client: DbClient = db) =>
  client.oneOrNone(
    `DELETE FROM "user" u
    WHERE u.uuid = $1
    RETURNING ${columnsCommaSeparated}`,
    [userUuid],
    camelize
  )

export const deleteUsersWithExpiredInvitation = (client: DbClient = db) =>
  client.map(
    `
    DELETE FROM "user" u
    WHERE ${expiredInvitationWhereCondition}
    RETURNING ${columnsCommaSeparated}`,
    [],
    camelize
  )
