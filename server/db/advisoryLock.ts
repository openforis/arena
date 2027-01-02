import { db, type DbClient } from './db'

/**
 * Runs fn holding a cluster-wide (Postgres session-level) advisory lock, waiting for it if another
 * server instance holds it; fn gets the connection holding the lock.
 */
export const runWithAdvisoryLock = <T>({
  lockName,
  fn,
}: {
  lockName: string
  fn: (client: DbClient) => Promise<T>
}): Promise<T> =>
  db.task(async (task) => {
    await task.one('SELECT pg_advisory_lock(hashtext($1))', [lockName])
    try {
      return await fn(task)
    } finally {
      await task.one('SELECT pg_advisory_unlock(hashtext($1))', [lockName])
    }
  })
