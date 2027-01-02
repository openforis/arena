import type { SystemConfiguration } from '@common/systemConfiguration/systemConfigurationTypes'
import { FileUtils } from '@webapp/utils/fileUtils'

export type SettingsSectionKey = Exclude<keyof SystemConfiguration, 'email'>

// text to show, or i18n key to translate
export type SettingValue = { text: string } | { i18nKey: string }
export type Setting = { key: string; value: SettingValue }

const viewKey = (key: string): SettingValue => ({ i18nKey: `systemConfigurationView:values.${key}` })
const toText = (value: string | number | null): SettingValue =>
  value === null || value === '' ? viewKey('notSet') : { text: String(value) }
const toYesNo = (value: boolean): SettingValue => ({ i18nKey: value ? 'common.yes' : 'common.no' })
const toConfigured = (value: boolean): SettingValue => viewKey(value ? 'configured' : 'notSet')
const toLimit = (value: number | null): SettingValue =>
  value === null ? viewKey('unlimited') : { text: value.toLocaleString() }
const toFileSize = (value: number): SettingValue => ({ text: FileUtils.toHumanReadableFileSize(value) })

const toSettings = (valueByKey: Record<string, SettingValue>): Setting[] =>
  Object.entries(valueByKey).map(([key, value]) => ({ key, value }))

const getters: { [K in SettingsSectionKey]: (configuration: SystemConfiguration[K]) => Record<string, SettingValue> } =
  {
    fileStorage: ({ type, location, s3Region, uploadLimitBytes }) => ({
      type: viewKey(`fileStorageType.${type}`),
      ...(type === 'db' ? {} : { location: toText(location) }),
      ...(type === 's3Bucket' ? { s3Region: toText(s3Region) } : {}),
      uploadLimit: toFileSize(uploadLimitBytes),
    }),
    externalServices: ({ rStudioUrl, whisp, planetMaps }) => ({
      rStudio: toText(rStudioUrl),
      whisp: toConfigured(whisp),
      planetMaps: toConfigured(planetMaps),
    }),
    security: (security) => ({
      publicUrl: toText(security.publicUrl),
      https: toYesNo(security.https),
      accessRequests: toYesNo(security.accessRequests),
      selfRegistration: toYesNo(security.selfRegistration),
      reCaptcha: toYesNo(security.reCaptcha),
      loginRateLimit: toYesNo(security.loginRateLimit),
      guestRateLimit: toYesNo(security.guestRateLimit),
    }),
    ai: (ai) => ({
      enabled: toYesNo(ai.enabled),
      ...(ai.enabled
        ? {
            defaultProvider: toText(ai.defaultProvider),
            // the other settings are about the default provider
            ...(ai.defaultProvider
              ? {
                  defaultModel: toText(ai.defaultModel),
                  dailyCallLimit: toLimit(ai.dailyCallLimit),
                  dailyCharLimit: toLimit(ai.dailyCharLimit),
                }
              : {}),
            userKeys: toYesNo(ai.userKeys),
          }
        : {}),
    }),
    system: (system) => ({
      arenaVersion: toText(system.arenaVersion),
      nodeVersion: toText(system.nodeVersion),
      postgresVersion: toText(system.postgresVersion),
      postGisVersion: toText(system.postGisVersion),
      databaseSize: toFileSize(system.databaseSizeBytes),
      jobQueueConcurrency: toText(system.jobQueueConcurrency),
      activityLog: toYesNo(system.activityLog),
      ...(system.activityLog
        ? {
            activityLogCategories:
              system.activityLogCategories.length > 0
                ? { text: system.activityLogCategories.join(', ') }
                : viewKey('all'),
          }
        : {}),
    }),
  }

export const settingsSectionKeys = Object.keys(getters) as SettingsSectionKey[]

/**
 * Settings to show in a section, in order; those without a meaning in the current configuration are left out.
 */
export const getSectionSettings = <K extends SettingsSectionKey>(
  sectionKey: K,
  configuration: SystemConfiguration
): Setting[] => toSettings(getters[sectionKey](configuration[sectionKey]))
