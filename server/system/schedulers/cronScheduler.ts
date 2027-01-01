import { Cron } from 'croner'

/**
 * Runs the specified function at the times (server local time) matched by the cron expression.
 */
export const scheduleJob = (cronExpression: string, fn: () => Promise<void>): Cron => new Cron(cronExpression, fn)
