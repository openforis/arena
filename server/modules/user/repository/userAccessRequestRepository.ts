import camelize from 'camelize'
import type { Readable } from 'node:stream'

import type { ArenaUuid } from '@openforis/arena-core'

import * as UserAccessRequest from '@core/user/userAccessRequest'
import { db, type DbClient } from '@server/db/db'
import * as DbUtils from '@server/db/dbUtils'

export const countUserAccessRequests = (client: DbClient = db): Promise<number> =>
  client.one(
    `
      SELECT COUNT (*) FROM user_access_request
    `,
    [],
    (row: { count: string }) => Number(row.count)
  )

const userAccessRequestsSelect = `
    SELECT 
      ar.*,
      u.status AS user_status,
      acc.name AS accepted_by_name,
      acc.email AS accepted_by_email,
      t.props ->> 'name' AS template_name,
      cs.name AS created_survey_name
    FROM user_access_request ar
    LEFT OUTER JOIN "user" u
      ON u.email = ar.email
    -- modified_by is set to the user who accepted the request (null when self-registered)
    LEFT OUTER JOIN "user" acc
      ON acc.uuid = ar.modified_by
    -- compared as text: templateUuid is a free JSON value
    LEFT OUTER JOIN survey t
      ON t.uuid::text = ar.props ->> 'templateUuid'
    -- accepting a request invites the new user into the created survey (by a system admin when self-registered)
    LEFT JOIN LATERAL (
      SELECT COALESCE(s.props ->> 'name', s.props_draft ->> 'name') AS name
      FROM user_invitation ui
      JOIN survey s
        ON s.uuid = ui.survey_uuid
      WHERE ui.user_uuid = u.uuid
        AND (ui.invited_by = ar.modified_by OR (ar.modified_by IS NULL AND ar.props ->> 'selfRegistered' = 'true'))
      ORDER BY ui.invited_date
      LIMIT 1
    ) cs ON TRUE
    ORDER BY
      ar.date_created DESC`

export const fetchUserAccessRequests = (
  { offset = 0, limit = null }: { offset?: number; limit?: number | null } = {},
  client: DbClient = db
): Promise<UserAccessRequest.UserAccessRequest[]> =>
  client.map(
    `${userAccessRequestsSelect}
    OFFSET $/offset/
    ${limit ? `LIMIT $/limit/` : ''}
  `,
    { offset, limit },
    camelize
  )

export const fetchUserAccessRequestsAsStream = (
  { processor }: { processor: (dbStream: Readable) => any },
  client: DbClient = db
) => DbUtils.fetchQueryAsStream({ query: DbUtils.formatQuery(userAccessRequestsSelect, []), client, processor })

export const fetchUserAccessRequestByEmail = (
  { email }: { email: string },
  client: DbClient = db
): Promise<UserAccessRequest.UserAccessRequest | null> =>
  client.oneOrNone(
    `
    SELECT * 
    FROM user_access_request
    WHERE email = $1
  `,
    [email],
    camelize
  )

export const fetchUserAccessRequestByUuid = (
  { uuid }: { uuid: ArenaUuid },
  client: DbClient = db
): Promise<UserAccessRequest.UserAccessRequest | null> =>
  client.oneOrNone(
    `
  SELECT * 
  FROM user_access_request
  WHERE uuid = $1
`,
    [uuid],
    camelize
  )

export const insertUserAccessRequest = (
  { userAccessRequest }: { userAccessRequest: Pick<UserAccessRequest.UserAccessRequest, 'email' | 'props'> },
  client: DbClient = db
): Promise<UserAccessRequest.UserAccessRequest> =>
  client.one(
    `
    INSERT INTO user_access_request AS u (email, props)
    VALUES ($1, $2::jsonb)
    RETURNING *`,
    [userAccessRequest.email, userAccessRequest.props],
    camelize
  )

export const updateUserAccessRequestStatus = (
  {
    userUuid,
    email,
    status,
  }: { userUuid: ArenaUuid | null; email: string; status: UserAccessRequest.UserAccessRequestStatus },
  client: DbClient = db
) =>
  client.oneOrNone(
    `
    UPDATE user_access_request
    SET 
      status = $/status/, 
      date_modified = NOW(), 
      modified_by = $/userUuid/
    WHERE email = $/email/
  `,
    { email, status, userUuid }
  )

export const deleteUserAccessRequestsByEmail = (
  { emails }: { emails: string[] },
  client: DbClient = db
): Promise<null> =>
  client.none(
    `DELETE FROM user_access_request 
    WHERE email IN ($1:csv)`,
    [emails]
  )

export const deleteExpiredUserAccessRequests = (client: DbClient = db): Promise<null> =>
  client.none(
    `DELETE FROM user_access_request 
    WHERE status = '${UserAccessRequest.status.CREATED}' 
      AND date_created < NOW() - INTERVAL '1 MONTH'`
  )
