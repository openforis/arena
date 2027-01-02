import type { ProcessEnv } from '@openforis/arena-server'

import { allCategoriesKeyword } from '@common/activityLog/activityLogCategories'
import type {
  SystemAiConfiguration,
  SystemConfiguration,
  SystemDatabaseInfo,
  SystemExternalServicesConfiguration,
  SystemFileStorageConfiguration,
  SystemInfo,
  SystemSecurityConfiguration,
} from '@common/systemConfiguration/systemConfigurationTypes'
import type { ENV } from '@core/processUtils'

type Env = typeof ENV
type ServerEnv = Pick<typeof ProcessEnv, 'loginRateLimitEnabled'>

/**
 * Removes the parts of a URL that can contain secrets (user, password and query).
 */
export const removeUrlSecrets = (value: string | null | undefined): string | null => {
  if (!value) return null
  try {
    const { protocol, host, pathname } = new URL(value)
    return `${protocol}//${host}${pathname === '/' ? '' : pathname}`
  } catch {
    // not a valid URL: not shown, because it could contain anything
    return null
  }
}

// 0, a negative number or anything that is not a number means unlimited
const toLimit = (value: number): number | null => (Number.isFinite(value) && value > 0 ? value : null)

const getFileStorage = (env: Env, type: SystemFileStorageConfiguration['type']): SystemFileStorageConfiguration => {
  const locationByType = { db: null, fileSystem: env.fileStoragePath, s3Bucket: env.fileStorageAwsS3BucketName }
  return {
    type,
    location: locationByType[type] ?? null,
    s3Region: type === 's3Bucket' ? (env.fileStorageAwsS3BucketRegion ?? null) : null,
    uploadLimitBytes: env.fileUploadLimit,
  }
}

const getExternalServices = (env: Env): SystemExternalServicesConfiguration => ({
  rStudioUrl: removeUrlSecrets(env.rStudioServerUrl || env.rStudioPoolServerURL),
  whisp: Boolean(env.whispApiKey),
  planetMaps: Boolean(env.mapApiKeyPlanet),
})

const getSecurity = (env: Env, serverEnv: ServerEnv): SystemSecurityConfiguration => ({
  publicUrl: removeUrlSecrets(env.arenaPublicUrl),
  https: env.useHttps,
  accessRequests: env.allowUserAccessRequest,
  selfRegistration: env.allowUserSelfRegistration,
  reCaptcha: env.reCaptchaEnabled,
  loginRateLimit: serverEnv.loginRateLimitEnabled,
  guestRateLimit: env.guestRateLimitEnabled,
  adminPasswordSet: Boolean(env.adminPassword),
})

const getAi = (env: Env): SystemAiConfiguration => ({
  enabled: env.aiFeaturesEnabled,
  defaultProvider: env.aiDefaultProvider || null,
  defaultModel: env.aiDefaultModel || null,
  dailyCallLimit: toLimit(env.aiDefaultDailyCallLimit),
  dailyCharLimit: toLimit(env.aiDefaultDailyCharLimit),
  userKeys: Boolean(env.aiUserKeyEncryptionSecret),
})

const getSystem = (env: Env, databaseInfo: SystemDatabaseInfo): SystemInfo => ({
  ...databaseInfo,
  arenaVersion: env.applicationVersion || null,
  nodeVersion: process.versions.node,
  jobQueueConcurrency: Number(env.jobQueueConcurrency),
  activityLog: !env.activityLogDisabled,
  activityLogCategories: env.activityLogCategories.includes(allCategoriesKeyword) ? [] : env.activityLogCategories,
})

/**
 * Settings of the server (email service excluded), without credentials.
 */
export const getServerSettings = ({
  env,
  serverEnv,
  fileStorageType,
  databaseInfo,
}: {
  env: Env
  serverEnv: ServerEnv
  fileStorageType: SystemFileStorageConfiguration['type']
  databaseInfo: SystemDatabaseInfo
}): Omit<SystemConfiguration, 'email'> => ({
  fileStorage: getFileStorage(env, fileStorageType),
  externalServices: getExternalServices(env),
  security: getSecurity(env, serverEnv),
  ai: getAi(env),
  system: getSystem(env, databaseInfo),
})
