import type { ArenaUuid } from '@openforis/arena-core'

import { db } from '@server/db/db'

const TABLE_NAME = 'record_printable_export_share'

type DbClient = typeof db

export type RecordPrintableExportShareRow = {
  uuid: ArenaUuid
  survey_id: number
  record_uuid: ArenaUuid
  entity_def_uuid: ArenaUuid
  entity_node_uuid: ArenaUuid
  access_token: string
  file_uuid: ArenaUuid
  content_type: string
  download_count: number
  date_created: Date | string
  date_modified: Date | string
  expires_at: Date | string
}

export type DeletedShareFileRow = {
  file_uuid: ArenaUuid | null
}

/**
 * Fetches a printable export share for an entity node.
 */
export const fetchBySurveyRecordEntityNode = (
  {
    surveyId,
    recordUuid,
    entityNodeUuid,
  }: {
    surveyId: number
    recordUuid: ArenaUuid
    entityNodeUuid: ArenaUuid
  },
  client: DbClient = db
): Promise<RecordPrintableExportShareRow | null> =>
  client.oneOrNone(
    `
    SELECT *
    FROM ${TABLE_NAME}
    WHERE survey_id = $1
      AND record_uuid = $2
      AND entity_node_uuid = $3`,
    [surveyId, recordUuid, entityNodeUuid]
  )

/**
 * Fetches and locks a printable export share for an entity node.
 */
export const fetchBySurveyRecordEntityNodeForUpdate = (
  {
    surveyId,
    recordUuid,
    entityNodeUuid,
  }: {
    surveyId: number
    recordUuid: ArenaUuid
    entityNodeUuid: ArenaUuid
  },
  client: DbClient = db
): Promise<RecordPrintableExportShareRow | null> =>
  client.oneOrNone(
    `
    SELECT *
    FROM ${TABLE_NAME}
    WHERE survey_id = $1
      AND record_uuid = $2
      AND entity_node_uuid = $3
    FOR UPDATE`,
    [surveyId, recordUuid, entityNodeUuid]
  )

/**
 * Fetches a printable export share by access token.
 */
export const fetchByAccessToken = (
  { accessToken }: { accessToken: string },
  client: DbClient = db
): Promise<RecordPrintableExportShareRow | null> =>
  client.oneOrNone(
    `
    SELECT *
    FROM ${TABLE_NAME}
    WHERE access_token = $1`,
    [accessToken]
  )

/**
 * Inserts a printable export share.
 */
export const insert = (
  {
    surveyId,
    recordUuid,
    entityDefUuid,
    entityNodeUuid,
    accessToken,
    fileUuid,
    contentType,
    expiresAt,
  }: {
    surveyId: number
    recordUuid: ArenaUuid
    entityDefUuid: ArenaUuid
    entityNodeUuid: ArenaUuid
    accessToken: string
    fileUuid: ArenaUuid
    contentType: string
    expiresAt: Date
  },
  client: DbClient = db
): Promise<RecordPrintableExportShareRow> =>
  client.one(
    `
    INSERT INTO ${TABLE_NAME}
      (survey_id, record_uuid, entity_def_uuid, entity_node_uuid, access_token, file_uuid, content_type, expires_at)
    VALUES
      ($1, $2, $3, $4, $5, $6, $7, $8)
    RETURNING *`,
    [surveyId, recordUuid, entityDefUuid, entityNodeUuid, accessToken, fileUuid, contentType, expiresAt]
  )

/**
 * Refreshes a printable export share after re-export.
 */
export const updateOnReexport = (
  {
    uuid,
    fileUuid,
    expiresAt,
    dateModified,
  }: {
    uuid: ArenaUuid
    fileUuid: ArenaUuid
    expiresAt: Date
    dateModified: Date
  },
  client: DbClient = db
): Promise<RecordPrintableExportShareRow> =>
  client.one(
    `
    UPDATE ${TABLE_NAME}
    SET file_uuid = $2,
        expires_at = $3,
        date_modified = $4
    WHERE uuid = $1
    RETURNING *`,
    [uuid, fileUuid, expiresAt, dateModified]
  )

/**
 * Increments the download count of a printable export share.
 */
export const incrementDownloadCount = ({ uuid }: { uuid: ArenaUuid }, client: DbClient = db): Promise<null> =>
  client.none(
    `
    UPDATE ${TABLE_NAME}
    SET download_count = download_count + 1
    WHERE uuid = $1`,
    [uuid]
  )

/**
 * Deletes all printable export shares for a record.
 */
export const deleteByRecordUuid = async (
  { surveyId, recordUuid }: { surveyId: number; recordUuid: ArenaUuid },
  client: DbClient = db
): Promise<DeletedShareFileRow[]> => deleteByRecordUuids({ surveyId, recordUuids: [recordUuid] }, client)

/**
 * Deletes all printable export shares for multiple records.
 */
export const deleteByRecordUuids = (
  { surveyId, recordUuids }: { surveyId: number; recordUuids: ArenaUuid[] },
  client: DbClient = db
): Promise<DeletedShareFileRow[]> => {
  if (!recordUuids?.length) {
    return Promise.resolve([])
  }
  return client.manyOrNone(
    `
    DELETE FROM ${TABLE_NAME}
    WHERE survey_id = $1
      AND record_uuid = ANY($2::uuid[])
    RETURNING file_uuid`,
    [surveyId, recordUuids]
  )
}
