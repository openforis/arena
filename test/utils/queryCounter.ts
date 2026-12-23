import { db } from '@server/db/db'

export type QueriesWork = { queries: number; rows: number }

/**
 * Runs the function counting the queries sent to the DB (transaction commands included) and the rows returned by them.
 */
export const countQueries = async <T>(run: () => Promise<T>): Promise<QueriesWork & { result: T }> => {
  const clientPrototype = (db as any).$config.pgp.pg.Client.prototype
  const queryOriginal = clientPrototype.query
  const work: QueriesWork = { queries: 0, rows: 0 }

  clientPrototype.query = function (...args: any[]) {
    work.queries += 1
    const callback = args.at(-1)
    if (typeof callback === 'function') {
      args[args.length - 1] = (error: unknown, queryResult: any) => {
        // more results when the query has more statements
        for (const { rows } of [queryResult ?? []].flat()) work.rows += rows?.length ?? 0
        callback(error, queryResult)
      }
    }
    return queryOriginal.apply(this, args)
  }
  try {
    const result = await run()
    return { ...work, result }
  } finally {
    clientPrototype.query = queryOriginal
  }
}
