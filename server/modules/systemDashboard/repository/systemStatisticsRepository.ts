import { AppInfos, Objects } from '@openforis/arena-core'

import { Schemata } from '@common/model/db'
import type {
  SystemStatisticsActiveUsers,
  SystemStatisticsAppVersion,
  SystemStatisticsRegisteredUsers,
  SystemUserAppAccess,
} from '@common/systemDashboard/systemStatisticsTypes'
import * as User from '@core/user/user'
import { DbOrder } from '@server/db'
import { db, type DbClient } from '@server/db/db'
import * as DbUtils from '@server/db/dbUtils'

type Granularity = 'day' | 'month'

const periodFormatByGranularity: Record<Granularity, string> = { day: 'YYYY-MM-DD', month: 'YYYY-MM' }

const todayUtc = `(NOW() AT TIME ZONE 'UTC')::date`

// first day (UTC) of the last periodsCount periods, the current one included
const sinceDate = (granularity: Granularity): string =>
  `(date_trunc('${granularity}', ${todayUtc}) - ($/periodsCount/ - 1) * INTERVAL '1 ${granularity}')::date`

// (period, user) pairs of the users active since the date of the "since" CTE: sign-ins and connections (user_app_usage) and,
// for the time before user_app_usage existed, the actions on the surveys (activity_log of every survey)
const activeUserPeriodsQuery = ({ granularity, surveyIds }: { granularity: Granularity; surveyIds: number[] }) =>
  [
    `SELECT DISTINCT date_trunc('${granularity}', date)::date AS period, user_uuid
    FROM user_app_usage
    WHERE date >= (SELECT since FROM since)`,
    ...surveyIds.map(
      (surveyId) =>
        // date_created::date and NOT system: covered by activity_log_user_aggregated_idx
        `SELECT DISTINCT date_trunc('${granularity}', date_created::date)::date AS period, user_uuid
        FROM ${Schemata.getSchemaSurvey(surveyId)}.activity_log
        WHERE NOT system AND date_created::date >= (SELECT since FROM since)`
    ),
  ].join(' UNION ')

/**
 * Returns the ids of all the surveys (the activity log is in every survey schema).
 */
export const fetchSurveyIds = (client: DbClient = db): Promise<number[]> =>
  client.map(`SELECT id FROM survey ORDER BY id`, [], (row: { id: number }) => row.id)

/**
 * Counts the users active in every day or month of the last periodsCount ones (periods without activity included).
 */
export const countActiveUsersByPeriod = (
  { granularity, periodsCount, surveyIds }: { granularity: Granularity; periodsCount: number; surveyIds: number[] },
  client: DbClient = db
): Promise<SystemStatisticsActiveUsers[]> =>
  client.map(
    `WITH since AS (SELECT ${sinceDate(granularity)} AS since),
    active_user_periods AS (
      ${activeUserPeriodsQuery({ granularity, surveyIds })}
    )
    SELECT to_char(p.period, $/periodFormat/) AS period, COUNT(aup.user_uuid) AS users_count
    FROM generate_series((SELECT since FROM since), ${todayUtc}, INTERVAL '1 ${granularity}') AS p(period)
    LEFT JOIN active_user_periods aup ON aup.period = p.period::date
    GROUP BY p.period
    ORDER BY p.period`,
    { periodsCount, periodFormat: periodFormatByGranularity[granularity] },
    (row: { period: string; users_count: string }) => ({ period: row.period, usersCount: Number(row.users_count) })
  )

type ActiveUsersCounts = { usersCount: number; webUsersCount: number; mobileUsersCount: number }

/**
 * Counts the users active in the last daysCount days, and among them the web and mobile ones (from user_app_usage only).
 */
export const countActiveUsers = (
  { daysCount, surveyIds }: { daysCount: number; surveyIds: number[] },
  client: DbClient = db
): Promise<ActiveUsersCounts> =>
  client.one(
    `WITH since AS (SELECT ${sinceDate('day')} AS since),
    active_users AS (
      ${activeUserPeriodsQuery({ granularity: 'day', surveyIds })}
    ),
    apps_users AS (
      SELECT
        BOOL_OR(app_id = $/webAppId/) AS web,
        -- a missing app id: activity of an older web app
        BOOL_OR(app_id NOT IN ($/webAppId/, '')) AS mobile
      FROM user_app_usage
      WHERE date >= (SELECT since FROM since)
      GROUP BY user_uuid
    )
    SELECT
      (SELECT COUNT(DISTINCT user_uuid) FROM active_users) AS users_count,
      (SELECT COUNT(*) FROM apps_users WHERE web) AS web_users_count,
      (SELECT COUNT(*) FROM apps_users WHERE mobile) AS mobile_users_count`,
    { periodsCount: daysCount, webAppId: AppInfos.appIds.arena },
    (row: { users_count: string; web_users_count: string; mobile_users_count: string }) => ({
      usersCount: Number(row.users_count),
      webUsersCount: Number(row.web_users_count),
      mobileUsersCount: Number(row.mobile_users_count),
    })
  )

// registration date not stored: estimated as the earliest of the first access request, invitation, owned survey and activity
const usersRegistrationQuery = `SELECT
    u.uuid,
    date_trunc('month', LEAST(
      (SELECT MIN(uar.date_created) FROM user_access_request uar WHERE uar.email = u.email),
      (SELECT MIN(ui.invited_date) FROM user_invitation ui WHERE ui.user_uuid = u.uuid),
      (SELECT MIN(s.date_created) FROM survey s WHERE s.owner_uuid = u.uuid),
      (SELECT MIN(ua.date) FROM user_app_usage ua WHERE ua.user_uuid = u.uuid)
    ))::date AS registration_month
  FROM "user" u
  -- invited users have not registered yet
  WHERE u.status <> $/invitedStatus/`

type RegisteredUsersResult = {
  months: SystemStatisticsRegisteredUsers[]
  usersWithoutRegistrationDateCount: number
}

/**
 * Counts the registered users at the end of every one of the last monthsCount months, and the new ones in every month.
 */
export const countRegisteredUsersByMonth = async (
  { monthsCount }: { monthsCount: number },
  client: DbClient = db
): Promise<RegisteredUsersResult> => {
  const rows = await client.any(
    `WITH users_registration AS (${usersRegistrationQuery})
    SELECT
      to_char(m.month, 'YYYY-MM') AS period,
      -- users without a registration date are counted from the first month
      (SELECT COUNT(*) FROM users_registration ur
        WHERE ur.registration_month IS NULL OR ur.registration_month <= m.month::date) AS users_count,
      (SELECT COUNT(*) FROM users_registration ur WHERE ur.registration_month = m.month::date) AS new_users_count,
      (SELECT COUNT(*) FROM users_registration ur WHERE ur.registration_month IS NULL) AS without_date_count
    FROM generate_series(${sinceDate('month')}, ${todayUtc}, INTERVAL '1 month') AS m(month)
    ORDER BY m.month`,
    { periodsCount: monthsCount, invitedStatus: User.userStatus.INVITED }
  )
  return {
    months: rows.map((row) => ({
      period: row.period,
      usersCount: Number(row.users_count),
      newUsersCount: Number(row.new_users_count),
    })),
    usersWithoutRegistrationDateCount: Number(rows[0]?.without_date_count ?? 0),
  }
}

/**
 * Counts the users, sign-ins and connections of every app version and platform in the last daysCount days.
 */
export const countUsersByAppVersion = (
  { daysCount }: { daysCount: number },
  client: DbClient = db
): Promise<SystemStatisticsAppVersion[]> =>
  client.map(
    `SELECT
      app_id,
      app_version,
      platform,
      COUNT(DISTINCT user_uuid) AS users_count,
      SUM(logins_count) AS logins_count,
      SUM(connections_count) AS connections_count,
      ${DbUtils.selectDate('MAX(last_seen_at)', 'last_seen_at')}
    FROM user_app_usage
    WHERE date >= ${sinceDate('day')}
    GROUP BY app_id, app_version, platform
    ORDER BY users_count DESC, app_id, app_version DESC, platform`,
    { periodsCount: daysCount },
    (row) => ({
      appId: row.app_id,
      appVersion: row.app_version,
      platform: row.platform,
      usersCount: Number(row.users_count),
      loginsCount: Number(row.logins_count),
      connectionsCount: Number(row.connections_count),
      lastSeenAt: row.last_seen_at,
    })
  )

// APP ACCESS (user_app_usage)

const appAccessSortBy = {
  date: 'date',
  user: 'user',
  app: 'app',
  platform: 'platform',
  lastSeenAt: 'lastSeenAt',
} as const

const orderByFieldBySortBy: Record<string, string> = {
  [appAccessSortBy.date]: 'ua.date',
  [appAccessSortBy.user]: 'u.email',
  [appAccessSortBy.app]: 'ua.app_id, ua.app_version',
  [appAccessSortBy.platform]: 'ua.platform',
  [appAccessSortBy.lastSeenAt]: 'ua.last_seen_at',
}

const appAccessSearchCondition = `(u.email ILIKE $/search/ OR u.name ILIKE $/search/
  OR ua.app_id ILIKE $/search/ OR ua.app_version ILIKE $/search/ OR ua.platform ILIKE $/search/)`

const appAccessFromClause = ({ search }: { search: string | null }) =>
  `FROM user_app_usage ua
  JOIN "user" u ON u.uuid = ua.user_uuid
  ${DbUtils.getWhereClause(Objects.isNotEmpty(search) && appAccessSearchCondition)}`

type FetchUserAppAccessParams = {
  offset?: number
  limit?: number | null
  search?: string | null
  sortBy?: string | null
  sortOrder?: string | null
}

/**
 * Fetches the access of the users to the apps per day, app version and platform, the latest first by default.
 */
export const fetchUserAppAccess = (
  { offset = 0, limit = null, search = null, sortBy = null, sortOrder = null }: FetchUserAppAccessParams,
  client: DbClient = db
): Promise<SystemUserAppAccess[]> => {
  const orderByField = sortBy ? orderByFieldBySortBy[sortBy] : null
  const orderBy = orderByField
    ? `${orderByField} ${DbOrder.normalize(sortOrder)}, ua.last_seen_at DESC`
    : 'ua.date DESC, ua.last_seen_at DESC'
  return client.map(
    `SELECT
      ua.user_uuid,
      u.name AS user_name,
      u.email AS user_email,
      to_char(ua.date, 'YYYY-MM-DD') AS date,
      ua.app_id,
      ua.app_version,
      ua.platform,
      ua.logins_count,
      ua.refreshes_count,
      ua.connections_count,
      ${DbUtils.selectDate('ua.first_seen_at', 'first_seen_at')},
      ${DbUtils.selectDate('ua.last_seen_at', 'last_seen_at')},
      ua.user_agent
    ${appAccessFromClause({ search })}
    ORDER BY ${orderBy}
    LIMIT $/limit/
    OFFSET $/offset/`,
    {
      search: DbUtils.prepareParameterForFilter(search),
      limit: DbUtils.normalizeLimit(limit),
      offset: DbUtils.normalizeOffset(offset),
    },
    (row) => ({
      userUuid: row.user_uuid,
      userName: row.user_name,
      userEmail: row.user_email,
      date: row.date,
      appId: row.app_id,
      appVersion: row.app_version,
      platform: row.platform,
      loginsCount: row.logins_count,
      refreshesCount: row.refreshes_count,
      connectionsCount: row.connections_count,
      firstSeenAt: row.first_seen_at,
      lastSeenAt: row.last_seen_at,
      userAgent: row.user_agent,
    })
  )
}

/**
 * Counts the rows of the app access matching the search.
 */
export const countUserAppAccess = (
  { search = null }: { search?: string | null },
  client: DbClient = db
): Promise<number> =>
  client.one(
    `SELECT COUNT(*) ${appAccessFromClause({ search })}`,
    { search: DbUtils.prepareParameterForFilter(search) },
    (row: { count: string }) => Number(row.count)
  )
