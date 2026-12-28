import type { Router } from 'express'

import { ApiAuthMiddleware } from '@openforis/arena-server'

import * as Request from '@server/utils/request'
import * as Response from '@server/utils/response'

import * as JobManager from './jobManager'
import { canUserReadJobSummary } from './jobUtils'

export const init = (app: Router): void => {
  app.get('/jobs', ApiAuthMiddleware.requireAdminPermission, async (req, res) => {
    const jobs = await JobManager.getAllJobsSummary()
    res.json(jobs)
  })

  app.get('/jobs/active', async (req, res) => {
    const jobSummary = await JobManager.getActiveJobSummary(Request.getUserUuid(req))
    res.json(jobSummary)
  })

  app.get('/jobs/:jobUuid', async (req, res) => {
    const { jobUuid } = Request.getParams(req)
    const jobSummary = await JobManager.getJobSummary(jobUuid)
    const user = Request.getUser(req)
    // another user's job is answered as not found
    res.json(jobSummary && canUserReadJobSummary({ user, jobSummary }) ? jobSummary : null)
  })

  app.delete('/jobs/active', async (req, res) => {
    await JobManager.cancelActiveJobByUserUuid(Request.getUserUuid(req))

    Response.sendOk(res)
  })

  app.delete('/jobs/:jobUuid', ApiAuthMiddleware.requireAdminPermission, async (req, res) => {
    const { jobUuid } = Request.getParams(req)
    await JobManager.cancelJobByUuid(jobUuid)
    Response.sendOk(res)
  })
}
