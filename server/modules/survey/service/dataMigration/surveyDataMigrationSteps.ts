import { Versions } from '@openforis/arena-core'

import * as ProcessUtils from '@core/processUtils'
import type { DbClient } from '@server/db/db'
import * as ChainManager from '@server/modules/analysis/manager'
import * as CategoryManager from '@server/modules/category/manager/categoryManager'
import { migrateCodeAttributesHierarchyCode } from '@server/modules/record/manager/codeAttributesHierarchyCodeMigration'
import * as NodeRepository from '@server/modules/record/repository/nodeRepository'
import * as SurveyFileManager from '@server/modules/survey/manager/surveyFileManager'
import { replaceNodeHierarchyDisaggregatedViewIfExists } from '@server/modules/surveyRdb/repository/nodeHierarchyDisaggregatedViewRepository'
import { createNodeHierarchyViewsIfMissing } from '@server/modules/surveyRdb/repository/nodeKeysHierarchyViewRepository'
import { migrateTaxaExcelCellValues } from '@server/modules/taxonomy/manager/taxaExcelCellValuesMigration'

export type SurveyDataMigrationStep = {
  version: string
  migrate: (params: { surveyId: number; client: DbClient }) => Promise<void>
  // run outside of any transaction, after the survey data migration has been committed (e.g. VACUUM); best effort
  migrateAfterCommit?: (params: { surveyId: number }) => Promise<void>
}

/**
 * Ordered list of per-survey data migration steps.
 * Each step is applied to a survey when its stored app version is lower than the step's version threshold.
 */
export const surveyDataMigrationSteps: SurveyDataMigrationStep[] = [
  {
    version: '2.3.20', // formerly versionWithCategoryItemIndexFix in server/system/dataMigrator/index.js
    migrate: async ({ surveyId, client }) => {
      await CategoryManager.initializeCategoryItemIndexesForSurvey({ surveyId }, client)
    },
  },
  {
    version: '2.7.2', // formerly versionWithNewFilePathFormat in server/system/dataMigrator/index.js
    migrate: async ({ surveyId, client }) => {
      await SurveyFileManager.migrateFilesToNewPathFormat({ surveyId }, client)
    },
  },
  {
    version: '2.8.3',
    migrate: async ({ surveyId, client }) => {
      await ChainManager.migrateSamplingDesignPhaseProps({ surveyId }, client)
    },
  },
  {
    // QR printable-export share table (arena-server) and related schema changes; no per-survey data transform.
    version: '2.8.5',
    migrate: async () => {},
  },
  {
    // node table partial value indexes and meta empty dictionaries removal (arena-server schema migrations):
    // reclaim the space of the rows updated by the schema migration.
    // The release with this version must include the arena-server version with those migrations.
    version: '2.9.8',
    migrate: async () => {},
    migrateAfterCommit: async ({ surveyId }) => {
      await NodeRepository.vacuumFullNodeTable({ surveyId })
    },
  },
  {
    version: '2.10.9',
    migrate: async ({ surveyId, client }) => {
      await migrateTaxaExcelCellValues({ surveyId }, client)
    },
  },
  {
    version: '3.0.3',
    migrate: async ({ surveyId, client }) => {
      await ChainManager.migrateChainNames({ surveyId }, client)
    },
  },
  {
    // node meta hierarchy no longer stored (rebuilt from the parent uuids): the RDB node hierarchy view reads it no more
    version: '3.1.1',
    migrate: async ({ surveyId, client }) => {
      await replaceNodeHierarchyDisaggregatedViewIfExists({ surveyId }, client)
    },
  },
  {
    // node meta hierarchy (h) removal (arena-server schema migration): reclaim the space of the updated rows.
    // The release with this version must include the arena-server version with that migration.
    version: '3.1.2',
    migrate: async () => {},
    migrateAfterCommit: async ({ surveyId }) => {
      await NodeRepository.vacuumFullNodeTable({ surveyId })
    },
  },
  {
    // dependent code attributes meta.hCode: the Collect import stored category item uuids or codes instead of node uuids
    version: '3.1.3',
    migrate: async ({ surveyId, client }) => {
      await migrateCodeAttributesHierarchyCode({ surveyId }, client)
    },
  },
  {
    // node meta dictionaries indexed by child def id under short keys (cA, cE, cV...) and flags under short keys (dV, qV):
    // reclaim the space of the updated rows
    version: '3.1.3',
    migrate: async ({ surveyId, client }) => {
      await NodeRepository.migrateNodeMetaToStoredKeys({ surveyId }, client)
    },
    migrateAfterCommit: async ({ surveyId }) => {
      await NodeRepository.vacuumFullNodeTable({ surveyId })
    },
  },
  {
    // node_def_uuid dropped from the node table (arena-server schema migration rebuilding it): recreate the RDB views
    // reading the node table, dropped with it. The release with this version must include that arena-server version
    // (bump this version if an earlier release ships without it: surveys stamped with it would skip the step).
    version: '3.1.5',
    migrate: async ({ surveyId, client }) => {
      await createNodeHierarchyViewsIfMissing({ surveyId }, client)
    },
  },
  // future per-survey migration steps are appended here, each with its own version threshold
]

/**
 * The highest version among the registered survey data migration steps.
 * Computed via `Versions` comparison (not string/insertion-order comparison), so it is correct even if steps
 * were ever registered out of order; falls back to '0.0.0' if the steps list is ever empty.
 */
export const latestSurveyDataMigrationVersion: string =
  surveyDataMigrationSteps.reduce(
    (latest: string | null, step) =>
      latest === null || Versions.isGreaterThan(step.version, latest) ? step.version : latest,
    null
  ) ?? '0.0.0'

/**
 * Returns a guaranteed-valid application version string to stamp a survey with, meaning "fully migrated as of
 * right now". This is the single place that decides that value: it falls back to
 * `latestSurveyDataMigrationVersion` whenever `ProcessUtils.ENV.applicationVersion` is falsy (e.g. `APP_VERSION`
 * not set, as happens with `yarn dev:server` or some container startups), is not a parseable version string, or
 * is older than that version (e.g. a build between two releases, whose surveys would otherwise stay pending),
 * so that a survey never gets stamped with a value that would later blow up `isSurveyDataMigrationPending`.
 */
export const getCurrentAppVersionStamp = (): string => {
  const { applicationVersion } = ProcessUtils.ENV
  if (!applicationVersion) return latestSurveyDataMigrationVersion
  try {
    return Versions.isLessThan(applicationVersion, latestSurveyDataMigrationVersion)
      ? latestSurveyDataMigrationVersion
      : applicationVersion
  } catch {
    return latestSurveyDataMigrationVersion
  }
}

/**
 * Determines whether a survey's per-survey data migration is still pending, given the app version
 * it was last migrated to. Returns true (fail safe: treat as still pending, so the migration job will
 * retry it, rather than throwing on every fetch) if the stored app version is not a parseable version
 * string, or if it is older than the latest survey data migration version.
 */
export const isSurveyDataMigrationPending = ({ appVersion }: { appVersion?: string }): boolean => {
  try {
    return Versions.isLessThan(appVersion ?? '0.0.0', latestSurveyDataMigrationVersion)
  } catch {
    return true
  }
}
