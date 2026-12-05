import type { Router } from 'express'

import * as Request from '@server/utils/request'
import * as AuthMiddleware from '../../auth/authApiMiddleware'
import * as SystemDashboardService from '../service/systemDashboardService'
import * as SystemStatisticsService from '../service/systemStatisticsService'

/**
 * Registers the system admin dashboard, statistics and app access API.
 */
export const init = (app: Router) => {
  // a rejected promise is passed to the error handlers by Express 5: no try/catch needed
  app.get('/admin/dashboard/users-stats', AuthMiddleware.requireAdminPermission, async (_req, res) => {
    res.json(await SystemDashboardService.fetchUsersStats())
  })

  app.get('/admin/dashboard/statistics', AuthMiddleware.requireAdminPermission, async (_req, res) => {
    res.json(await SystemStatisticsService.fetchStatistics())
  })

  app.get('/admin/app-access', AuthMiddleware.requireAdminPermission, async (req, res) => {
    const { offset, limit, search, sortBy, sortOrder } = Request.getParams(req)
    const list = await SystemStatisticsService.fetchUserAppAccess({ offset, limit, search, sortBy, sortOrder })
    res.json({ list })
  })

  app.get('/admin/app-access/count', AuthMiddleware.requireAdminPermission, async (req, res) => {
    const { search } = Request.getParams(req)
    res.json({ count: await SystemStatisticsService.countUserAppAccess({ search }) })
  })
}
