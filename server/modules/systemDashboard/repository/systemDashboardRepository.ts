import type { SystemDashboardCountryUsers } from '@common/systemDashboard/systemDashboardTypes'
import * as User from '@core/user/user'
import * as UserAccessRequest from '@core/user/userAccessRequest'
import { db, type DbClient } from '@server/db/db'

const countryProp = UserAccessRequest.keysProps.country

/**
 * Counts the registered users and the active ones (with an open WebSocket connection) grouped by country.
 * The country comes from the user props or, when missing, from the user access request.
 */
export const countUsersByCountry = (
  { activeUsersWindowMinutes }: { activeUsersWindowMinutes: number },
  client: DbClient = db
): Promise<SystemDashboardCountryUsers[]> =>
  client.map(
    `WITH active_users AS (
      SELECT DISTINCT user_uuid
      FROM connected_socket
      WHERE (last_seen_at + $2 * INTERVAL '1 minute') > NOW() at time zone 'utc'
    ),
    access_request_country AS (
      SELECT DISTINCT ON (email) email, NULLIF(props ->> '${countryProp}', '') AS country
      FROM user_access_request
      ORDER BY email, date_created DESC
    ),
    users_country AS (
      SELECT
        COALESCE(NULLIF(u.props ->> '${countryProp}', ''), arc.country) AS country,
        au.user_uuid IS NOT NULL AS active
      FROM "user" u
      LEFT JOIN access_request_country arc ON arc.email = u.email
      LEFT JOIN active_users au ON au.user_uuid = u.uuid
      -- invited users have not registered yet
      WHERE u.status <> $1
    )
    SELECT country, COUNT(*) AS users_count, COUNT(*) FILTER (WHERE active) AS active_users_count
    FROM users_country
    GROUP BY country
    ORDER BY users_count DESC`,
    [User.userStatus.INVITED, activeUsersWindowMinutes],
    (row: { country: string | null; users_count: string; active_users_count: string }) => ({
      countryCode: row.country,
      usersCount: Number(row.users_count),
      activeUsersCount: Number(row.active_users_count),
    })
  )
