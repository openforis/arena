import type { SystemDatabaseInfo } from '@common/systemConfiguration/systemConfigurationTypes'
import { ENV } from '@core/processUtils'
import { getServerSettings, removeUrlSecrets } from '@server/modules/systemConfiguration/service/serverSettings'

const databaseInfo: SystemDatabaseInfo = { postgresVersion: '16.1', postGisVersion: '3.4', databaseSizeBytes: 1024 }

const secrets = {
  adminPassword: 'secret-admin',
  aiDefaultApiKey: 'secret-ai',
  aiUserKeyEncryptionSecret: 'secret-encryption',
  fileStorageAwsAccessKey: 'secret-aws-id',
  fileStorageAwsSecretAccessKey: 'secret-aws',
  mapApiKeyPlanet: 'secret-planet',
  reCaptchaSecretKey: 'secret-captcha',
  rStudioPoolServerURL: 'https://user:secret-url@rstudio.example.org/pool?key=secret-query',
  rStudioPoolServiceKey: 'secret-rstudio',
  rStudioServerUrl: undefined,
  whispApiKey: 'secret-whisp',
}

const getSettings = (env: Record<string, unknown> = {}, fileStorageType: 'db' | 'fileSystem' | 's3Bucket' = 'db') =>
  getServerSettings({
    env: { ...ENV, ...env } as typeof ENV,
    serverEnv: { loginRateLimitEnabled: true },
    fileStorageType,
    databaseInfo,
  })

describe('System configuration: server settings', () => {
  test('never include credentials', () => {
    const settings = getSettings(secrets, 's3Bucket')
    expect(JSON.stringify(settings)).not.toContain('secret-')
    expect(settings.externalServices).toEqual({
      rStudioUrl: 'https://rstudio.example.org/pool',
      whisp: true,
      planetMaps: true,
    })
    expect(settings.security.adminPasswordSet).toBe(true)
    expect(settings.ai.userKeys).toBe(true)
  })

  test.each([
    [undefined, null],
    ['', null],
    ['not a url', null],
    ['https://arena.example.org/', 'https://arena.example.org'],
    ['http://user:pwd@localhost:8787/a?b=c#d', 'http://localhost:8787/a'],
  ])('removes the secrets from the URL %s', (url, expected) => {
    expect(removeUrlSecrets(url)).toBe(expected)
  })

  test('file storage location depends on the storage type', () => {
    const env = { fileStoragePath: '/files', fileStorageAwsS3BucketName: 'bucket', fileStorageAwsS3BucketRegion: 'eu' }
    expect(getSettings(env, 'db').fileStorage).toMatchObject({ type: 'db', location: null, s3Region: null })
    expect(getSettings(env, 'fileSystem').fileStorage).toMatchObject({ location: '/files', s3Region: null })
    expect(getSettings(env, 's3Bucket').fileStorage).toMatchObject({ location: 'bucket', s3Region: 'eu' })
  })

  test('AI limits not positive or not valid are unlimited', () => {
    const { ai } = getSettings({ aiDefaultDailyCallLimit: 0, aiDefaultDailyCharLimit: Number.NaN })
    expect(ai).toMatchObject({ dailyCallLimit: null, dailyCharLimit: null })
    expect(getSettings({ aiDefaultDailyCallLimit: 50 }).ai.dailyCallLimit).toBe(50)
  })

  test('activity log categories are empty when all are enabled', () => {
    expect(getSettings({ activityLogCategories: ['all'] }).system.activityLogCategories).toEqual([])
    expect(getSettings({ activityLogCategories: ['survey'] }).system.activityLogCategories).toEqual(['survey'])
  })
})
