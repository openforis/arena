import * as express from 'express'
import morgan from 'morgan'

import { ServiceType } from '@openforis/arena-core'
import { ArenaServer, JobRepository, ProcessEnv, runWithClusterLock } from '@openforis/arena-server'

import * as ProcessUtils from '@core/processUtils'
import * as JobManager from '@server/job/jobManager'
import * as Log from '@server/log/log'
import { removeCopiedLegacyKeys } from '@server/modules/ai/service/aiPrefsWriter'
import { getAiPolicyCeilingErrors } from '@server/modules/ai/service/policyCeilings'
import * as authApi from '@server/modules/auth/api/authApi'
import { stripServerOnlyPrefsFromLoginResponse } from '@server/modules/auth/authResponseMiddleware'
import AllSurveysDataMigrationJob from '@server/modules/survey/service/dataMigration/allSurveysDataMigrationJob'
import * as SurveyFileService from '@server/modules/survey/service/surveyFileService'
import * as UserManager from '@server/modules/user/manager/userManager'
import * as UserService from '@server/modules/user/service/userService'
import { createUserServiceWithPrefsUpdate } from '@server/modules/user/service/userServicePrefsOverride'

import * as apiRouter from './apiRouter'
import { registerArenaServerServices } from './arenaServerServices'
import { googleAnalyticsScriptHandler } from './googleAnalyticsScript'
import { mobilePreviewMiddleware } from './mobilePreviewMiddleware'
import * as ExpiredUserInvitationsCleanup from './schedulers/expiredUserInvitationsCleanup'
import * as RecordPreviewCleanup from './schedulers/recordPreviewCleanup'
import * as StaleJobsCleanup from './schedulers/staleJobsCleanup'
import * as StaleSurveySchemasCleanup from './schedulers/staleSurveySchemasCleanup'
import * as TempFilesCleanup from './schedulers/tempFilesCleanup'
import * as TemporarySurveysCleanup from './schedulers/temporarySurveysCleanup'
import * as UserResetPasswordCleanup from './schedulers/userResetPasswordCleanup'
import * as UserSignInsCleanup from './schedulers/userSignInsCleanup'
import * as UserTempAuthTokensCleanup from './schedulers/userTempAuthTokensCleanup'
import { SwaggerInitializer } from './swaggerInitializer'
import { systemErrorMiddleware } from './systemErrorMiddleware'

const createHttpRequestLogger = () => {
  if (!ProcessUtils.isEnvDevelopment && !ProcessUtils.ENV.logHttpRequests) return null
  // written through log4js (not to stdout directly), so requests end up in the log file too
  const httpLogger = Log.getLogger('HttpRequest')
  const stream = { write: (message) => httpLogger.debug(message.trimEnd()) }
  return morgan(':method :url :status :response-time ms - :res[content-length]', { stream })
}

export const run = async () => {
  const logger = Log.getLogger('AppCluster')

  logger.info('server initialization start')

  // an invalid ceiling disables AI for that data class: make the misconfiguration visible
  for (const message of getAiPolicyCeilingErrors()) {
    logger.error(message)
  }

  // Skip arena-server's own startup-time survey-schema migration loop (still migrates the public schema
  // synchronously here, as before): AllSurveysDataMigrationJob (below) now migrates each survey's schema
  // itself, together with that survey's data migration, so the two no longer need to run twice.
  // registered by arena-server before its own middlewares, so rejected requests (e.g. 401) are logged too
  const httpRequestLogger = createHttpRequestLogger()
  const arenaApp = await ArenaServer.init({
    skipSurveySchemaDbMigrations: true,
    // the login routes belong to arena-server: strip the server-only prefs from what they send
    initialMiddlewares: [...(httpRequestLogger ? [httpRequestLogger] : []), stripServerOnlyPrefsFromLoginResponse],
  })
  const { express: app, serviceRegistry } = arenaApp
  registerArenaServerServices(serviceRegistry)
  // arena-server's user service cannot update the prefs (it throws), which its login uses when the current survey of
  // the user cannot be loaded
  serviceRegistry.registerService(
    ServiceType.user,
    createUserServiceWithPrefsUpdate(
      serviceRegistry.getService(ServiceType.user),
      UserManager.updateUserPrefsAndFetchGroups
    )
  )

  // Fail any pending/running job rows left behind by a previous incarnation of this exact process
  // (crash or restart): must run before this process enqueues any job of its own, since a
  // pending/running row still tagged with this instanceId at this point can only be orphaned - a
  // fresh boot couldn't have created it yet. Cluster-wide staleness (a dyno that never comes back)
  // is still covered by StaleJobsCleanup below.
  const orphanedJobsCount = await JobRepository.failOrphanedByInstanceId(ProcessEnv.instanceId)
  if (orphanedJobsCount > 0) {
    logger.warn(`marked ${orphanedJobsCount} orphaned job(s) as failed (instanceId: ${ProcessEnv.instanceId})`)
  }

  // ====== app initializations
  app.use(/^\/$/, (req, res) => res.redirect('/app/home/'))

  const { arenaRoot, arenaDist: dist } = ProcessUtils.ENV

  // Google Analytics (optional, GOOGLE_ANALYTICS_ID)
  app.get('/analytics.js', googleAnalyticsScriptHandler)

  // static resources
  app.use('/', express.static(dist))
  app.use('/app{/*path}', express.static(dist))
  app.use('/guest{/*path}', express.static(dist))
  const imgDir = `${arenaRoot}/web-resources/img`
  app.use('/img', express.static(imgDir))
  const geoDir = `${arenaRoot}/web-resources/geo`
  app.use('/geo', express.static(geoDir))
  // Arena Mobile web preview (yarn mobile-preview:download)
  app.use('/mobile-preview', mobilePreviewMiddleware, express.static(`${arenaRoot}/mobile-preview`))
  app.use('/noHeader{/*path}', express.static(dist))

  // ====== APIs
  authApi.init(app)
  app.use('/api', apiRouter.router)

  SwaggerInitializer.init(app)

  // registered after the routes: the arena-server error middleware is registered before them and never reached
  app.use(systemErrorMiddleware)

  // ====== System Admin user creation
  await runWithClusterLock({
    lockName: 'boot-insert-system-admin-user',
    fn: () => UserService.insertSystemAdminUserIfNotExisting(),
  })

  // run files storage check after DB migrations
  await SurveyFileService.checkFilesStorage()

  // system admin user needed to run the surveys data migration job (enqueued below)
  const adminUser = await UserManager.fetchUserByEmail(ProcessUtils.ENV.adminEmail)
  if (!adminUser) {
    const message = `cannot start surveys data migration job: system admin user not found for ADMIN_EMAIL "${ProcessUtils.ENV.adminEmail}"; check that ADMIN_EMAIL is correctly configured and that a matching system admin user exists`
    logger.error(message)
    throw new Error(message)
  }

  // ====== Update app version in DB
  const infoService = serviceRegistry.getService(ServiceType.info) as unknown as { updateVersion: () => Promise<void> }
  await infoService.updateVersion()

  // ====== AI provider keys copied from another user: removed before any request is served. Every instance runs it
  // (idempotent): a cluster try-lock would let an instance serve while another one is still removing them
  const usersWithCopiedAiKeys = await removeCopiedLegacyKeys()
  if (usersWithCopiedAiKeys > 0) {
    logger.warn(`removed the AI provider keys copied between users from ${usersWithCopiedAiKeys} user(s)`)
  }

  // ====== Start server
  await ArenaServer.start(arenaApp)

  // ====== Schedulers
  // initialized first: their startup run deletes surveys (temporary ones and the untouched ones of users with expired
  // invitation) that the surveys data migration job would otherwise migrate needlessly (or while they are being deleted)
  await TemporarySurveysCleanup.init()
  await ExpiredUserInvitationsCleanup.init()
  await StaleSurveySchemasCleanup.init()

  // Migrate surveys data in the background, without blocking server startup;
  // enqueued after checkFilesStorage (above) completes, so the two do not concurrently move the same survey files
  JobManager.enqueueJob(new AllSurveysDataMigrationJob({ user: adminUser }))

  await TempFilesCleanup.init()
  await UserResetPasswordCleanup.init()
  await RecordPreviewCleanup.init()
  // await SurveysFilesPropsCleanup.init()
  await UserTempAuthTokensCleanup.init()
  await UserSignInsCleanup.init()
  await StaleJobsCleanup.init()

  logger.info('server initialization complete; server started.')
}
