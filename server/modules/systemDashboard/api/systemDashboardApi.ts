import type { Router } from 'express'

import * as Request from '@server/utils/request'
import * as AuthMiddleware from '../../auth/authApiMiddleware'
import * as SystemDashboardService from '../service/systemDashboardService'
import * as SystemStatisticsService from '../service/systemStatisticsService'

/**
 * Registers the system admin dashboard, statistics and user activity API.
 */
export const init = (app: Router) => {
  // a rejected promise is passed to the error handlers by Express 5: no try/catch needed
  app.get('/admin/dashboard/users-stats', AuthMiddleware.requireAdminPermission, async (_req, res) => {
    res.json(await SystemDashboardService.fetchUsersStats())
  })

  app.get('/admin/dashboard/statistics', AuthMiddleware.requireAdminPermission, async (_req, res, next) => {
    try {
      res.json(await SystemStatisticsService.fetchStatistics())
    } catch (error) {
      next(error)
    }
  })

  app.get('/admin/user-activity', AuthMiddleware.requireAdminPermission, async (req, res, next) => {
    try {
      const { offset, limit, search, sortBy, sortOrder } = Request.getParams(req)
      const list = await SystemStatisticsService.fetchUserActivity({ offset, limit, search, sortBy, sortOrder })
      res.json({ list })
    } catch (error) {
      next(error)
    }
  })

  app.get('/admin/user-activity/count', AuthMiddleware.requireAdminPermission, async (req, res, next) => {
    try {
      const { search } = Request.getParams(req)
      res.json({ count: await SystemStatisticsService.countUserActivity({ search }) })
    } catch (error) {
      next(error)
    }
  })
}
