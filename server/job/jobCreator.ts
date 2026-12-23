import type { ArenaUuid } from '@openforis/arena-core'

import type Job from './job'

type JobClass = new (params: Record<string, any>) => Job

// job modules are loaded on demand: a job thread loads only the modules of the job it runs
const jobClassLoadersByType: Record<string, () => Promise<JobClass>> = {
  AllSurveysDataMigrationJob: async () =>
    (await import('@server/modules/survey/service/dataMigration/allSurveysDataMigrationJob')).default,
  ArenaImportJob: async () => (await import('@server/modules/arenaImport/service/arenaImport/arenaImportJob')).default,
  ArenaMobileDataImportJob: async () =>
    (await import('@server/modules/mobile/service/arenaMobileDataImport/arenaMobileDataImportJob')).default,
  ArenaMobileDataImportSummaryJob: async () =>
    (await import('@server/modules/mobile/service/arenaMobileDataImport/arenaMobileDataImportSummaryJob')).default,
  CategoriesBatchImportJob: async () =>
    (await import('@server/modules/category/service/categoriesBatchImportJob')).default,
  CategoriesExportJob: async () => (await import('@server/modules/category/service/categoriesExportJob')).default,
  CategoryGeoPackageExportJob: async () =>
    (await import('@server/modules/category/service/categoryGeoPackageExportJob')).default,
  CategoryImportJob: async () => (await import('@server/modules/category/service/categoryImportJob')).default,
  CollectDataImportJob: async () =>
    (await import('@server/modules/collectImport/service/collectImport/collectDataImportJob')).default,
  CollectImportJob: async () =>
    (await import('@server/modules/collectImport/service/collectImport/collectImportJob')).default,
  DataExportJob: async () => (await import('@server/modules/dataExport/service/dataExportJob')).default,
  DataImportJob: async () => (await import('@server/modules/dataImport/service/dataImportJob')).default,
  DataImportValidationJob: async () =>
    (await import('@server/modules/dataImport/service/dataImportValidationJob')).default,
  DataMatrixExportJob: async () => (await import('@server/modules/dataExport/service/dataMatrixExportJob')).default,
  DataSummaryExportJob: async () => (await import('@server/modules/dataExport/service/dataSummaryExportJob')).default,
  GeoJsonDataExportJob: async () =>
    (await import('@server/modules/geo/service/geoJsonDataExportJob')).GeoJsonDataExportJob,
  MessageSendJob: async () => (await import('@server/modules/message/service/messageSendJob')).default,
  OdkDataImportJob: async () => (await import('@server/modules/odkImport/service/odkImport/odkDataImportJob')).default,
  OdkImportJob: async () => (await import('@server/modules/odkImport/service/odkImport/odkImportJob')).default,
  PersistOlapDataJob: async () => (await import('@server/modules/analysis/service/olap/persistOlapDataJob')).default,
  PersistResultsJob: async () => (await import('@server/modules/analysis/service/rChain/persistResultsJob')).default,
  RecordsCloneJob: async () => (await import('@server/modules/record/service/recordsCloneJob')).default,
  RecordsValidationJob: async () => (await import('@server/modules/record/service/recordsValidationJob')).default,
  SamplingPointDataWhispJob: async () =>
    (await import('@server/modules/geo/service/whispSamplingPointData/samplingPointDataWhispJob')).default,
  SchemaSummaryExportJob: async () =>
    (await import('@server/modules/survey/service/schemaSummary/schemaSummaryExportJob')).default,
  SelectedRecordsExportJob: async () =>
    (await import('@server/modules/record/service/selectedRecordsExportJob')).default,
  SurveyActivityLogClearJob: async () =>
    (await import('@server/modules/survey/service/surveyActivityLogClearJob')).default,
  SurveyCloneJob: async () => (await import('@server/modules/survey/service/clone/surveyCloneJob')).default,
  SurveyCompareApplyJob: async () =>
    (await import('@server/modules/surveyCompare/service/surveyCompareApplyJob')).default,
  SurveyCompareJob: async () => (await import('@server/modules/surveyCompare/service/surveyCompareJob')).default,
  SurveyCreatorJob: async () => (await import('@server/modules/survey/service/surveyCreateJob')).default,
  SurveyExportJob: async () => (await import('@server/modules/survey/service/surveyExport/surveyExportJob')).default,
  SurveyLabelsImportJob: async () => (await import('@server/modules/survey/service/surveyLabelsImportJob')).default,
  SurveyPublishJob: async () => (await import('@server/modules/survey/service/publish/surveyPublishJob')).default,
  SurveyUnpublishJob: async () => (await import('@server/modules/survey/service/unpublish/surveyUnpublishJob')).default,
  SurveysListExportJob: async () => (await import('@server/modules/survey/service/surveysListExportJob')).default,
  SurveysRdbRefreshJob: async () => (await import('@server/modules/surveyRdb/service/surveysRdbRefreshJob')).default,
  TaxonomyImportJob: async () => (await import('@server/modules/taxonomy/service/taxonomyImportJob')).default,
  UsersBackupExportJob: async () =>
    (await import('@server/modules/user/service/usersBackup/usersBackupExportJob')).default,
  UsersBackupImportJob: async () =>
    (await import('@server/modules/user/service/usersBackup/usersBackupImportJob')).default,
  VaidationReportGenerationJob: async () =>
    (await import('@server/modules/record/service/validationReportGenerationJob')).default,
}

export const jobTypes = Object.keys(jobClassLoadersByType)

/**
 * Loads the class of the job with the specified type.
 */
export const loadJobClass = async (jobType: string): Promise<JobClass> => {
  const loader = jobClassLoadersByType[jobType]
  if (!loader) throw new Error(`Unknown job type: ${jobType}`)
  return loader()
}

/**
 * Creates the job of the specified type, loading its modules.
 */
export const createJob = async (
  jobType: string,
  params: Record<string, any>,
  jobUuid?: ArenaUuid | null
): Promise<Job> => {
  const JobClass = await loadJobClass(jobType)
  const job = new JobClass(params)
  if (jobUuid) {
    // the job is tracked with the uuid assigned when it was enqueued
    ;(job as { uuid: ArenaUuid }).uuid = jobUuid
    job.initLogger()
  }
  return job
}
