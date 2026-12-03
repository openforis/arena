import type { Router } from 'express'

import * as AuthMiddleware from '../../auth/authApiMiddleware'
import * as SystemDashboardService from '../service/systemDashboardService'

/**
 * Registers the system admin dashboard API.
 */
export const init = (app: Router) => {
  app.get('/admin/dashboard/users-stats', AuthMiddleware.requireAdminPermission, async (_req, res, next) => {
    try {
      res.json(await SystemDashboardService.fetchUsersStats())
    } catch (error) {
      next(error)
    }
  })
}
