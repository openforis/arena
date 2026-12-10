// values can be missing or (when injected by webpack DefinePlugin) not strings
const isTrue = (val: unknown): boolean => {
  if (val === null || val === undefined) return false
  if (typeof val === 'string') return ['true', '1'].includes(val.trim().toLocaleLowerCase())
  return val === true || val === 1
}

const getJson = (val: string | undefined): unknown => {
  if (!val) return undefined
  try {
    return JSON.parse(val)
  } catch {
    return undefined
  }
}

// Empty or non-numeric → default; 0 (or negative) is kept as is ("unlimited" for the rate limit).
export const getNumberOrDefault = (val: unknown, defaultValue: number): number => {
  if (typeof val !== 'string' || val.trim() === '') return defaultValue
  const parsed = Number(val)
  return Number.isNaN(parsed) ? defaultValue : parsed
}

// Comma-separated list → trimmed, non-empty items.
const getList = (val: unknown): string[] =>
  typeof val === 'string'
    ? val
        .split(',')
        .map((item) => item.trim())
        .filter((item) => item.length > 0)
    : []

const environments = {
  development: 'development',
  production: 'production',
} as const

export const ENV = {
  arenaRoot: process.env.ARENA_ROOT,
  arenaDist: process.env.ARENA_DIST,
  arenaPort: process.env.PORT || process.env.ARENA_PORT || '9090',
  nodeEnv: process.env.NODE_ENV || environments.development,
  debug: isTrue(process.env.DEBUG),
  tempFolder: process.env.TEMP_FOLDER || '/tmp/arena_upload',
  buildReport: isTrue(process.env.BUILD_REPORT),
  // APP VERSION
  applicationVersion: process.env.APP_VERSION,
  // EMAIL
  // not set: sendgrid when its API key is set, otherwise no email service (emails are not sent)
  emailService: process.env.EMAIL_SERVICE || (process.env.SENDGRID_API_KEY ? 'sendgrid' : null),
  emailFrom: process.env.EMAIL_FROM,
  emailAuthUser: process.env.EMAIL_AUTH_USER,
  emailAuthPassword: process.env.EMAIL_AUTH_PASSWORD,
  emailTransportOptions: getJson(process.env.EMAIL_TRANSPORT_OPTIONS),
  // the actual sender address used when sending emails (see server/utils/mailer/mailer.js);
  // EMAIL_FROM_RESOLVED is only ever set by the client webpack bundle (see webpack.config.mts),
  // where it carries this same resolved value across to the browser
  emailFromResolved:
    process.env.EMAIL_FROM_RESOLVED || process.env.EMAIL_FROM || process.env.ADMIN_EMAIL || process.env.EMAIL_AUTH_USER,
  // address shown to users in emails, to contact in case of problems (e.g. an access request they didn't make)
  supportEmail: process.env.SUPPORT_EMAIL || process.env.ADMIN_EMAIL,
  sendGridApiKey: process.env.SENDGRID_API_KEY,
  emailAmazonSESHost: process.env.EMAIL_AMAZON_SES_HOST,
  emailAmazonSESPort: Number(process.env.EMAIL_AMAZON_SES_PORT) || 465,
  // ANALYSIS
  analysisOutputDir: process.env.ANALYSIS_OUTPUT_DIR,
  // SERVER
  useHttps: isTrue(process.env.USE_HTTPS),
  // Public origin baked into QR codes / emails when set (no trailing slash). Falls back to request Host.
  arenaPublicUrl: process.env.ARENA_PUBLIC_URL || '',
  fileUploadLimit: Number(process.env.FILE_UPLOAD_LIMIT) || 1024 ** 3, // 1GB
  // RStudio Server
  rStudioDownloadServerUrl: process.env.RSTUDIO_DOWNLOAD_SERVER_URL,
  rStudioServerUrl: process.env.RSTUDIO_SERVER_URL,
  rStudioPoolServerURL: process.env.RSTUDIO_POOL_SERVER_URL,
  rStudioPoolServiceKey: process.env.RSTUDIO_POOL_SERVICE_KEY,
  // Arena Mobile web build used for the mobile preview in the survey designer (preview hidden when not set):
  // /mobile-preview/ when downloaded by the build (yarn mobile-preview:download)
  mobilePreviewUrl: process.env.MOBILE_PREVIEW_URL,
  // ReCaptcha
  reCaptchaEnabled: isTrue(process.env.RECAPTCHA_ENABLED),
  reCaptchaSiteKey: process.env.RECAPTCHA_SITE_KEY,
  reCaptchaSecretKey: process.env.RECAPTCHA_SECRET_KEY,
  // Rate limit of the guest endpoints (password reset, access request), per client IP and server process
  guestRateLimitEnabled: isTrue(process.env.RATE_LIMIT_GUEST_ENABLED ?? 'true'),
  guestRateLimitWindowMs: Number(process.env.RATE_LIMIT_GUEST_WINDOW_MS) || 15 * 60 * 1000,
  guestRateLimitRequestsPerWindow: Number(process.env.RATE_LIMIT_GUEST_REQUESTS_PER_WINDOW) || 20,
  // Map
  mapApiKeyPlanet: process.env.MAP_API_KEY_PLANET,
  // SYSTEM ADMIN USER
  // - admin email address
  //   used to create default system admin user when DB is empty
  //   and to send emails to the users)
  adminEmail: process.env.ADMIN_EMAIL,
  // - admin user password
  adminPassword: process.env.ADMIN_PASSWORD,
  allowUserAccessRequest: isTrue(process.env.ALLOW_USER_ACCESS_REQUEST ?? 'true'),
  // the access request form creates the account directly (no approval by a system admin)
  allowUserSelfRegistration:
    isTrue(process.env.ALLOW_USER_ACCESS_REQUEST ?? 'true') && isTrue(process.env.ALLOW_USER_SELF_REGISTRATION),
  // FILE STORAGE
  fileStoragePath: process.env.FILE_STORAGE_PATH,
  fileStorageAwsAccessKey: process.env.FILE_STORAGE_AWS_ACCESS_KEY,
  fileStorageAwsSecretAccessKey: process.env.FILE_STORAGE_AWS_SECRET_ACCESS_KEY,
  fileStorageAwsS3BucketName: process.env.FILE_STORAGE_AWS_S3_BUCKET_NAME,
  fileStorageAwsS3BucketRegion: process.env.FILE_STORAGE_AWS_S3_BUCKET_REGION,
  // Job queue
  jobQueueConcurrency: process.env.JOB_QUEUE_CONCURRENCY || 3,
  // DB connections pool size of each job thread (a job runs in a single transaction)
  jobThreadPgPoolMax: process.env.JOB_THREAD_PG_POOL_MAX || 10,
  // max heap size (MB) of each job thread: a job exceeding it fails instead of exhausting the server memory
  jobThreadMaxOldSpaceSize: Number(process.env.JOB_THREAD_MAX_OLD_SPACE_SIZE) || undefined,
  // WHISP
  whispApiKey: process.env.WHISP_API_KEY,
  // Activity log
  activityLogDisabled: isTrue(process.env.ACTIVITY_LOG_DISABLED),
  // categories of activities to log (e.g. survey,record,user); all if not set
  activityLogCategories: getList(process.env.ACTIVITY_LOG_CATEGORIES),
  // HTTP requests log (always enabled in development)
  logHttpRequests: isTrue(process.env.LOG_HTTP_REQUESTS),
  // Google Analytics tag ID (e.g. G-XXXXXXXXXX): analytics disabled if not set
  googleAnalyticsId: process.env.GOOGLE_ANALYTICS_ID,
  // Experimental features
  experimentalFeatures: isTrue(process.env.EXPERIMENTAL_FEATURES),
  // ===== AI =====
  // Master kill switch for all AI features
  aiFeaturesEnabled: isTrue(process.env.AI_FEATURES_ENABLED ?? 'false'),
  // Per-feature flags as a JSON object; a flag can only disable a feature, e.g.
  // {"translation":false,"dataDictionary":false}
  aiFeatureFlags: getJson(process.env.AI_FEATURE_FLAGS),
  // Default provider (used when user has no override)
  aiDefaultProvider: process.env.AI_DEFAULT_PROVIDER, // openai | anthropic | google | google-vertex | openai-compatible | vercel-ai-sdk
  aiDefaultModel: process.env.AI_DEFAULT_MODEL,
  aiDefaultApiKey: process.env.AI_DEFAULT_API_KEY,
  aiDefaultBaseUrl: process.env.AI_DEFAULT_BASE_URL,
  // Master encryption key for user-stored API keys (32-byte hex)
  aiUserKeyEncryptionSecret: process.env.AI_USER_KEY_ENCRYPTION_SECRET,
  // Limits
  aiMaxPromptChars: Number(process.env.AI_MAX_PROMPT_CHARS) || 200000,
  aiMaxOutputTokens: Number(process.env.AI_MAX_OUTPUT_TOKENS) || 4096,
  aiRequestTimeoutMs: Number(process.env.AI_REQUEST_TIMEOUT_MS) || 60000,
  // Requests per user per minute on the gateway endpoint; 0 or negative = unlimited
  aiRateLimitPerMinute: getNumberOrDefault(process.env.RATE_LIMIT_AI_PER_MINUTE, 30),
  // Calls of one user to the endpoints of their providers (test, model list, save) that may run at the same time;
  // 0 or negative = unlimited
  aiProviderMaxInFlightPerUser: getNumberOrDefault(process.env.AI_PROVIDER_MAX_IN_FLIGHT_PER_USER, 3),
  // Daily budget per user of the Arena default provider (UTC day); 0 or negative = unlimited
  aiDefaultDailyCallLimit: getNumberOrDefault(process.env.AI_DEFAULT_DAILY_CALL_LIMIT, 200),
  aiDefaultDailyCharLimit: getNumberOrDefault(process.env.AI_DEFAULT_DAILY_CHAR_LIMIT, 2000000),
  // User-configured base URLs allowed even if they resolve to a private address (org-hosted models)
  aiOrgHostedBaseUrls: getList(process.env.AI_ORG_HOSTED_BASE_URLS),
  // Test servers only: enables the canned "mock" provider (AI_DEFAULT_PROVIDER=mock)
  aiMockProviderEnabled: isTrue(process.env.AI_MOCK_PROVIDER_ENABLED),
  // Survey AI policy ceilings (off | onDevice | orgHosted | cloud); invalid values are treated as off
  aiPolicyMaxSchema: process.env.AI_POLICY_MAX_SCHEMA ?? 'cloud',
  aiPolicyMaxData: process.env.AI_POLICY_MAX_DATA ?? 'cloud',
}

export const isEnvDevelopment = ENV.nodeEnv === environments.development
export const isEnvProduction = ENV.nodeEnv === environments.production
