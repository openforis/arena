import camelize from 'camelize'

import type { ArenaSurvey, ArenaUser } from '@openforis/arena-core'
import { Schemata } from '@openforis/arena-server'

import * as ActivityLog from '@common/activityLog/activityLog'
import * as ActivityLogCategories from '@common/activityLog/activityLogCategories'
import * as Chain from '@common/analysis/chain'
import * as A from '@core/arena'
import * as ProcessUtils from '@core/processUtils'
import * as Survey from '@core/survey/survey'
import * as User from '@core/user/user'
import { db, DbClient } from '@server/db/db'
import * as DbUtils from '@server/db/dbUtils'
import { getLogger } from '@server/log/log'
import * as NodeKeysHierarchyView from '@server/modules/surveyRdb/schemaRdb/nodeKeysHierarchyView'

export const tableName = 'activity_log'

export const tableColumns = [
  ActivityLog.keys.type,
  'user_uuid',
  ActivityLog.keys.content,
  ActivityLog.keys.system,
  'date_created',
] // Used for activity_logs values batch insert

const logger = getLogger('ActivityLogRepository')

const invalidCategoryNames = ActivityLogCategories.getInvalidCategoryNames(ProcessUtils.ENV.activityLogCategories)
if (invalidCategoryNames.length > 0) {
  logger.warn(`ACTIVITY_LOG_CATEGORIES: unknown categories ignored: ${invalidCategoryNames.join(', ')}`)
}

const isActivityTypeLogged = (activityType: string | undefined): boolean =>
  ActivityLogCategories.isActivityTypeLogged({
    activityType: activityType ?? '',
    disabled: ProcessUtils.ENV.activityLogDisabled,
    categories: ProcessUtils.ENV.activityLogCategories,
  })

// ===== CREATE
export const insert = async (
  user: ArenaUser,
  surveyId: number,
  type: string,
  content: Record<string, any> | null,
  system: boolean,
  client: DbClient = db
): Promise<void> => {
  if (!isActivityTypeLogged(type)) {
    return
  }
  await client.none(
    `
    INSERT INTO ${Schemata.getSchemaSurvey(surveyId)}.activity_log (type, user_uuid, content, system)
    VALUES ($1, $2, $3::jsonb, $4)`,
    [type, User.getUuid(user), content || {}, system]
  )
}

export const insertMany = async (
  user: ArenaUser,
  surveyId: number,
  activities: ActivityLog.ActivityLog[],
  client: DbClient = db
): Promise<void> => {
  // activities of different types (and categories) can be inserted together
  const activitiesToLog = activities.filter((activity) => isActivityTypeLogged(ActivityLog.getType(activity)))
  if (activitiesToLog.length === 0) {
    return
  }
  await client.none(
    DbUtils.insertAllQueryBatch(
      Schemata.getSchemaSurvey(surveyId),
      tableName,
      tableColumns,
      activitiesToLog.map((activity) => ({
        ...activity,
        user_uuid: User.getUuid(user),
        date_created: ActivityLog.getDateCreated(activity) || new Date(),
        [ActivityLog.keys.system]: ActivityLog.isSystem(activity),
      }))
    )
  )
}

// ===== READ
export const fetchSimple = (
  { surveyId, limit = 30, offset = 0 }: { surveyId: number; limit?: number; offset?: number },
  client: DbClient = db
): Promise<ActivityLog.ActivityLog[]> =>
  client.map(
    `SELECT l.* 
    FROM ${Schemata.getSchemaSurvey(surveyId)}.activity_log l
    ORDER BY l.id
    OFFSET $/offset/
    LIMIT $/limit/
  `,
    { offset, limit },
    A.camelizePartial({ limitToLevel: 1 })
  )

export const count = ({ surveyId }: { surveyId: number }, client: DbClient = db): Promise<number> =>
  client.one(`SELECT COUNT(*) FROM ${Schemata.getSchemaSurvey(surveyId)}.activity_log`, [], (row) => Number(row.count))

export const fetch = ({
  surveyInfo,
  activityTypes = null,
  idGreaterThan = null,
  idLessThan = null,
  limit = 30,
  orderBy = 'DESC',
  client = db,
}: {
  surveyInfo: ArenaSurvey
  // null: all the activity types
  activityTypes?: string[] | null
  idGreaterThan?: number | null
  idLessThan?: number | null
  limit?: number | null
  orderBy?: string
  client?: DbClient
}): Promise<ActivityLog.ActivityLog[]> => {
  const surveyUuid = Survey.getUuid(surveyInfo)
  const surveyId = Survey.getIdSurveyInfo(surveyInfo)
  const published = Survey.isPublished(surveyInfo)
  const schema = Schemata.getSchemaSurvey(surveyId)

  const limitedById = idGreaterThan || idLessThan
  const conditionLimitedById = idGreaterThan ? ' id > $4' : ' id < $5'
  // orderBy is interpolated in the query: allow only a sort direction
  const orderDirection = String(orderBy).toUpperCase() === 'ASC' ? 'ASC' : 'DESC'

  return client.map(
    `
  WITH
      log_days AS 
      (
        -- Get rows up to offset+limit.
        -- From this we obtain the earliest date to we need to consider in the later query.
        select date
        from ${schema}.activity_log_user_aggregate_keys
        WHERE true
        ${activityTypes ? ' AND type in ($2:csv)' : ''}
        ${limitedById ? ` AND ${conditionLimitedById}` : ''}
        ${
          !Number.isNaN(Number(limit)) ? 'LIMIT $3::int + 100' : 'LIMIT ALL'
        } -- add 100 rows to get a better estimation of date
      ),
      log_days_all AS (
        -- With the date, refine the query to include ALL rows
        -- from activity_log_user_aggregate up to and including that date.
        --
        -- Then sort the result with the real timestamp to obtain the correct
        -- ordering of log entries from the view.
        SELECT *
        FROM ${schema}.activity_log_user_aggregate
        WHERE date_created >= (select min(log_days.date) from log_days)
        ${activityTypes ? ' AND type in ($2:csv)' : ''}
      ),
      log_limited AS (
        -- With the correct list of rows, sort them in the right order
        -- and return the result respecting the given LIMIT and OFFSET parameters.
        SELECT
          id,
          content,
          type,
          user_uuid, 
          ${DbUtils.selectDate('date_created')},
          content_uuid
        FROM log_days_all
        ${limitedById ? `WHERE ${conditionLimitedById}` : ''}
        ORDER BY date_created DESC, id DESC -- id is a tie-breaker
        ${!Number.isNaN(Number(limit)) ? 'LIMIT $3' : 'LIMIT ALL'}
        
      )

    SELECT
      l.*,
      u.name AS user_name,
      r.uuid AS record_uuid,  
      to_json(
        json_build_object(
              'uuid', t.uuid,
              'id', t.id,
              'props', (t.props || t.props_draft)
              )
             ) AS taxonomy,
      to_json(c) AS category,
      
      -- node activities keys
    ${
      published
        ? `
      n_h.${NodeKeysHierarchyView.columns.nodeDefUuid},
      n_h.${NodeKeysHierarchyView.columns.keysHierarchy},
      `
        : ''
    }
      -- user activities keys
      user_target.name AS target_user_name,
      user_target.email AS target_user_email,
      agu.user_uuid AS target_user_uuid, -- null if user has been removed from survey
      
      -- analysis activities keys
      chain.uuid AS chain_uuid,
      chain.props->'${Chain.keysProps.labels}' AS processing_chain_labels
    FROM
      log_limited AS l
    JOIN
      public."user" u
    ON
      u.uuid = l.user_uuid
    LEFT OUTER JOIN 
      ${schema}.record r
    ON
      r.uuid = l.content_uuid
      
    LEFT OUTER JOIN
      ${schema}.taxonomy t
    ON
      t.uuid = l.content_uuid   
      
     LEFT OUTER JOIN
     (
        SELECT 
          c.id,
          c.published,
          c.validation,
          c.uuid,
          (c.props || c.props_draft) as props,
          (
            SELECT
              json_agg(
              json_build_object(
              'uuid', level.uuid,
              'id', level.id,
              'props', (level.props || level.props_draft),
              'category_uuid', level.category_uuid,
              'index', level.index
              )
              )
            FROM  ${schema}.category_level level
            WHERE level.category_uuid = c.uuid
        ) as levels
       
        FROM  ${schema}.category c
       ) as c
    ON
      c.uuid = l.content_uuid OR (l.content::json->>'categoryUuid' IS NOT NULL AND c.uuid = (l.content::json->>'categoryUuid')::uuid)
    
    -- start of node activities part
    ${
      published
        ? `
    LEFT OUTER JOIN
      ${NodeKeysHierarchyView.getNameWithSchema(surveyId)} n_h
    ON
      l.content_uuid = n_h.${NodeKeysHierarchyView.columns.nodeUuid}
    `
        : ''
    }
    -- end of node activities part

    -- start of user activities part
    
    -- join with user table to get user name and email
    LEFT OUTER JOIN 
      public.user user_target
    ON 
      user_target.uuid = l.content_uuid
    -- join with auth group tables to check if the target user has been removed 
    LEFT OUTER JOIN
      public.auth_group_user agu
    ON
      agu.user_uuid = user_target.uuid 
    LEFT OUTER JOIN
      public.auth_group ag
    ON 
      ag.uuid = agu.group_uuid AND ag.survey_uuid = $1
    -- end of user activities part

    -- start of analysis activities part
    LEFT OUTER JOIN 
      ${schema}.chain
    ON 
      chain.uuid IN (l.content_uuid, (l.content->>'chainUuid')::uuid)    
    -- end of analysis activities part

    ORDER BY
      l.id ${orderDirection}`,
    [surveyUuid, activityTypes, limit, idGreaterThan, idLessThan],
    camelize
  )
}

export const fetchTableSize = async ({ surveyId }: { surveyId: number }, client: DbClient = db): Promise<number> => {
  const schema = Schemata.getSchemaSurvey(surveyId)
  return DbUtils.fetchTableSize({ schema, table: 'activity_log' }, client)
}

export const deleteAll = ({ surveyId }: { surveyId: number }, client: DbClient = db): Promise<null> => {
  const schema = Schemata.getSchemaSurvey(surveyId)
  // keep only first 5 logs (survey creation logs); useful to determine if survey is empty or brand new
  return client.none(`DELETE FROM ${schema}.activity_log WHERE id > 5`)
}
