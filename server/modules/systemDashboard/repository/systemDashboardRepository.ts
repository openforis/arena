import { AppInfos } from '@openforis/arena-core'

import type { SystemDashboardCountryUsers } from '@common/systemDashboard/systemDashboardTypes'
import { Countries } from '@core/countries'
import * as User from '@core/user/user'
import * as UserAccessRequest from '@core/user/userAccessRequest'
import { db, type DbClient } from '@server/db/db'

const countryProp = UserAccessRequest.keysProps.country

type CountUsersByCountryParams = {
  activeWebUsersWindowMinutes: number
  activeMobileUsersWindowMinutes: number
}

type CountUsersByCountryRow = {
  country: string | null
  users_count: string
  active_users_count: string
  active_web_users_count: string
  active_mobile_users_count: string
}

/**
 * Counts the registered users and the active ones grouped by country (ISO 3166-1 alpha-3 code).
 * The country is the one of the IP address of the latest use of an app (sign-in, session refresh, WebSocket connection)
 * or of the latest sign-in or, when not known, the one in the user props or in the user access request.
 * Web users are active with an open WebSocket connection, mobile users when Arena Mobile refreshed its session recently.
 */
export const countUsersByCountry = (
  { activeWebUsersWindowMinutes, activeMobileUsersWindowMinutes }: CountUsersByCountryParams,
  client: DbClient = db
): Promise<SystemDashboardCountryUsers[]> =>
  client.map(
    `WITH active_web_users AS (
      SELECT DISTINCT user_uuid
      FROM connected_socket
      WHERE (last_seen_at + $/activeWebUsersWindowMinutes/ * INTERVAL '1 minute') > NOW() AT TIME ZONE 'UTC'
    ),
    -- refresh tokens of the web app have no app id
    active_mobile_users AS (
      SELECT DISTINCT user_uuid
      FROM user_refresh_token
      WHERE props #>> '{appInfo,appId}' <> $/webAppId/
        AND (date_created + $/activeMobileUsersWindowMinutes/ * INTERVAL '1 minute') > NOW() AT TIME ZONE 'UTC'
    ),
    -- alpha-2 code of the latest use of an app (sign-in, session refresh, WebSocket connection)
    app_usage_country AS (
      SELECT DISTINCT ON (user_uuid) user_uuid, country
      FROM user_app_usage
      WHERE country IS NOT NULL
      ORDER BY user_uuid, last_seen_at DESC
    ),
    -- alpha-2 code of the latest sign-in (known only for the sign-ins of the last 90 days, then deleted)
    sign_in_country AS (
      SELECT DISTINCT ON (user_uuid) user_uuid, country
      FROM user_sign_in
      WHERE country IS NOT NULL
      ORDER BY user_uuid, date_created DESC
    ),
    access_request_country AS (
      SELECT DISTINCT ON (email) email, NULLIF(props ->> '${countryProp}', '') AS country
      FROM user_access_request
      ORDER BY email, date_created DESC
    ),
    users_country AS (
      SELECT
        COALESCE(
          $/codeByAlpha2/::jsonb ->> auc.country,
          $/codeByAlpha2/::jsonb ->> sic.country,
          NULLIF(u.props ->> '${countryProp}', ''),
          arc.country
        ) AS country,
        awu.user_uuid IS NOT NULL AS active_web,
        amu.user_uuid IS NOT NULL AS active_mobile
      FROM "user" u
      LEFT JOIN app_usage_country auc ON auc.user_uuid = u.uuid
      LEFT JOIN sign_in_country sic ON sic.user_uuid = u.uuid
      LEFT JOIN access_request_country arc ON arc.email = u.email
      LEFT JOIN active_web_users awu ON awu.user_uuid = u.uuid
      LEFT JOIN active_mobile_users amu ON amu.user_uuid = u.uuid
      -- invited users have not registered yet
      WHERE u.status <> $/invitedStatus/
    )
    SELECT
      country,
      COUNT(*) AS users_count,
      COUNT(*) FILTER (WHERE active_web OR active_mobile) AS active_users_count,
      COUNT(*) FILTER (WHERE active_web) AS active_web_users_count,
      COUNT(*) FILTER (WHERE active_mobile) AS active_mobile_users_count
    FROM users_country
    GROUP BY country
    ORDER BY users_count DESC`,
    {
      activeWebUsersWindowMinutes,
      activeMobileUsersWindowMinutes,
      webAppId: AppInfos.appIds.arena,
      invitedStatus: User.userStatus.INVITED,
      codeByAlpha2: JSON.stringify(Countries.codeByAlpha2),
    },
    (row: CountUsersByCountryRow) => ({
      countryCode: row.country,
      usersCount: Number(row.users_count),
      activeUsersCount: Number(row.active_users_count),
      activeWebUsersCount: Number(row.active_web_users_count),
      activeMobileUsersCount: Number(row.active_mobile_users_count),
    })
  )
