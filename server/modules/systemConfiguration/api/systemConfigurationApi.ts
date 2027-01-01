import type { Router } from 'express'

import * as Request from '@server/utils/request'
import * as AuthMiddleware from '../../auth/authApiMiddleware'
import * as SystemConfigurationService from '../service/systemConfigurationService'

/**
 * Registers the API of the server configuration (system admins only).
 */
export const init = (app: Router) => {
  app.get('/admin/configuration', AuthMiddleware.requireAdminPermission, async (_req, res) => {
    res.json(await SystemConfigurationService.fetchConfiguration())
  })

  app.post('/admin/configuration/email/test', AuthMiddleware.requireAdminPermission, async (req, res) => {
    const { to } = Request.getBody(req) ?? {}
    const user = Request.getUser(req)
    const serverUrl = Request.getPublicServerUrl(req)
    res.json(await SystemConfigurationService.sendTestEmail({ user, to, serverUrl }))
  })
}
