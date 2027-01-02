// these objects are sent to the client: never include credentials, only whether they are set

export type SystemEmailConfiguration = {
  // null when the email service is not configured: emails are not sent
  service: string | null
  from: string | null
  // mail server (host:port); null for the services called with an API
  server: string | null
  supportEmail: string | null
}

export type SystemFileStorageConfiguration = {
  type: 'db' | 'fileSystem' | 's3Bucket'
  // folder or bucket; null when the files are stored in the database
  location: string | null
  s3Region: string | null
  uploadLimitBytes: number
}

export type SystemExternalServicesConfiguration = {
  // address of RStudio Server (or of the service starting its instances); null when not configured
  rStudioUrl: string | null
  whisp: boolean
  planetMaps: boolean
}

export type SystemSecurityConfiguration = {
  publicUrl: string | null
  https: boolean
  accessRequests: boolean
  selfRegistration: boolean
  reCaptcha: boolean
  loginRateLimit: boolean
  guestRateLimit: boolean
  // the variable should be removed after the first startup
  adminPasswordSet: boolean
}

export type SystemAiConfiguration = {
  enabled: boolean
  defaultProvider: string | null
  defaultModel: string | null
  // null: unlimited
  dailyCallLimit: number | null
  dailyCharLimit: number | null
  // users can save the API keys of their own providers
  userKeys: boolean
}

export type SystemDatabaseInfo = {
  postgresVersion: string
  postGisVersion: string | null
  databaseSizeBytes: number
}

export type SystemInfo = SystemDatabaseInfo & {
  arenaVersion: string | null
  nodeVersion: string
  jobQueueConcurrency: number
  activityLog: boolean
  // empty: all the categories
  activityLogCategories: string[]
}

export type SystemConfiguration = {
  email: SystemEmailConfiguration
  fileStorage: SystemFileStorageConfiguration
  externalServices: SystemExternalServicesConfiguration
  security: SystemSecurityConfiguration
  ai: SystemAiConfiguration
  system: SystemInfo
}

export type SystemTestEmailResult = { ok: true } | { ok: false; error: string }

export type FileStorageTestStep = 'write' | 'read' | 'delete'

export type SystemFileStorageTestResult = { ok: true } | { ok: false; step: FileStorageTestStep; error: string }
