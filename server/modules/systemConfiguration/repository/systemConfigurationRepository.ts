import type { SystemDatabaseInfo } from '@common/systemConfiguration/systemConfigurationTypes'
import { db, type DbClient } from '@server/db/db'

/**
 * Fetches the versions of PostgreSQL and PostGIS and the size of the database.
 */
export const fetchDatabaseInfo = (client: DbClient = db): Promise<SystemDatabaseInfo> =>
  client.one(
    `SELECT
      current_setting('server_version') AS postgres_version,
      (SELECT extversion FROM pg_extension WHERE extname = 'postgis') AS postgis_version,
      pg_database_size(current_database()) AS database_size`,
    [],
    (row) => ({
      postgresVersion: row.postgres_version,
      postGisVersion: row.postgis_version,
      databaseSizeBytes: Number(row.database_size),
    })
  )
