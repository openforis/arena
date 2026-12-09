import { type } from './activityLog'

export const ActivityLogCategory = {
  survey: 'survey',
  category: 'category',
  taxonomy: 'taxonomy',
  record: 'record',
  // node creations, value updates and deletions: by far the largest part of the activity log
  recordData: 'recordData',
  user: 'user',
  analysis: 'analysis',
} as const

export type ActivityLogCategory = (typeof ActivityLogCategory)[keyof typeof ActivityLogCategory]

// enables every category in ACTIVITY_LOG_CATEGORIES
export const allCategoriesKeyword = 'all'

type ActivityLogType = (typeof type)[keyof typeof type]

// explicit map (not by name prefix): nodeDef* types are survey changes, node* types are record data
const categoryByType: Record<ActivityLogType, ActivityLogCategory> = {
  [type.surveyCreate]: ActivityLogCategory.survey,
  [type.surveyOwnerUpdate]: ActivityLogCategory.survey,
  [type.surveyPropUpdate]: ActivityLogCategory.survey,
  [type.surveyAiPolicyUpdate]: ActivityLogCategory.survey,
  [type.surveyPublish]: ActivityLogCategory.survey,
  [type.surveyUnpublish]: ActivityLogCategory.survey,
  [type.surveyCollectImport]: ActivityLogCategory.survey,
  [type.surveyArenaImport]: ActivityLogCategory.survey,
  [type.surveyOdkImport]: ActivityLogCategory.survey,
  [type.nodeDefCreate]: ActivityLogCategory.survey,
  [type.nodeDefUpdate]: ActivityLogCategory.survey,
  [type.nodeDefMarkDeleted]: ActivityLogCategory.survey,
  [type.nodeDefConversion]: ActivityLogCategory.survey,
  [type.nodeDefNodesDelete]: ActivityLogCategory.survey,

  [type.categoryInsert]: ActivityLogCategory.category,
  [type.categoryPropUpdate]: ActivityLogCategory.category,
  [type.categoryDelete]: ActivityLogCategory.category,
  [type.categoryLevelInsert]: ActivityLogCategory.category,
  [type.categoryLevelPropUpdate]: ActivityLogCategory.category,
  [type.categoryLevelDelete]: ActivityLogCategory.category,
  [type.categoryLevelsDelete]: ActivityLogCategory.category,
  [type.categoryItemInsert]: ActivityLogCategory.category,
  [type.categoryItemPropUpdate]: ActivityLogCategory.category,
  [type.categoryItemDelete]: ActivityLogCategory.category,
  [type.categoryImport]: ActivityLogCategory.category,
  [type.categoryConvertToReportingData]: ActivityLogCategory.category,
  [type.categoryConvertToSamplingPointData]: ActivityLogCategory.category,
  [type.categoryConvertToGeoPackage]: ActivityLogCategory.category,

  [type.taxonomyCreate]: ActivityLogCategory.taxonomy,
  [type.taxonomyPropUpdate]: ActivityLogCategory.taxonomy,
  [type.taxonomyDelete]: ActivityLogCategory.taxonomy,
  [type.taxonomyTaxaDelete]: ActivityLogCategory.taxonomy,
  [type.taxonomyTaxaImport]: ActivityLogCategory.taxonomy,
  [type.taxonInsert]: ActivityLogCategory.taxonomy,
  [type.taxonUpdate]: ActivityLogCategory.taxonomy,
  [type.taxonDelete]: ActivityLogCategory.taxonomy,
  [type.taxaReorder]: ActivityLogCategory.taxonomy,

  [type.recordCreate]: ActivityLogCategory.record,
  [type.recordDelete]: ActivityLogCategory.record,
  [type.recordOwnerUpdate]: ActivityLogCategory.record,
  [type.recordStepUpdate]: ActivityLogCategory.record,
  [type.recordImport]: ActivityLogCategory.record,
  [type.recordImportFromCollect]: ActivityLogCategory.record,
  [type.recordMerge]: ActivityLogCategory.record,

  [type.nodeCreate]: ActivityLogCategory.recordData,
  [type.nodeValueUpdate]: ActivityLogCategory.recordData,
  [type.nodeDelete]: ActivityLogCategory.recordData,

  [type.userInvite]: ActivityLogCategory.user,
  [type.userUpdate]: ActivityLogCategory.user,
  [type.userRemove]: ActivityLogCategory.user,

  [type.chainCreate]: ActivityLogCategory.analysis,
  [type.chainPropUpdate]: ActivityLogCategory.analysis,
  [type.analysisNodeDefPropUpdate]: ActivityLogCategory.analysis,
  [type.chainStatusExecSuccess]: ActivityLogCategory.analysis,
  [type.chainDelete]: ActivityLogCategory.analysis,
  [type.rStudioInstanceCreate]: ActivityLogCategory.analysis,
}

const categoryValues: string[] = Object.values(ActivityLogCategory)

/**
 * Returns the category of an activity type, or undefined for a type not in the map.
 */
export const getCategory = (activityType: string): ActivityLogCategory | undefined =>
  categoryByType[activityType as ActivityLogType]

/**
 * Returns the configured category names that are neither a category nor the "all" keyword.
 */
export const getInvalidCategoryNames = (categories: string[]): string[] =>
  categories.filter((category) => category !== allCategoriesKeyword && !categoryValues.includes(category))

/**
 * Tells whether an activity of the given type is written to the activity log.
 * An empty categories list (ACTIVITY_LOG_CATEGORIES not set) or "all" logs every type, unknown types included.
 */
export const isActivityTypeLogged = ({
  activityType,
  disabled = false,
  categories = [],
}: {
  activityType: string
  disabled?: boolean
  categories?: string[]
}): boolean => {
  if (disabled) return false
  if (categories.length === 0 || categories.includes(allCategoriesKeyword)) return true
  const category = getCategory(activityType)
  return category !== undefined && categories.includes(category)
}
