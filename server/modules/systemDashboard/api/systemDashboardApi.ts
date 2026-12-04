import type { Router } from 'express'

import * as AuthMiddleware from '../../auth/authApiMiddleware'
import * as SystemDashboardService from '../service/systemDashboardService'

/**
 * Registers the system admin dashboard API.
 */
export const init = (app: Router) => {
  // a rejected promise is passed to the error handlers by Express 5: no try/catch needed
  app.get('/admin/dashboard/users-stats', AuthMiddleware.requireAdminPermission, async (_req, res) => {
    res.json(await SystemDashboardService.fetchUsersStats())
  })
}
