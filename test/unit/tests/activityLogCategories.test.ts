import * as ActivityLog from '@common/activityLog/activityLog'
import {
  ActivityLogCategory,
  getCategory,
  getInvalidCategoryNames,
  isActivityTypeLogged,
} from '@common/activityLog/activityLogCategories'

describe('activity log categories', () => {
  test('every activity type has a category', () => {
    const typesWithoutCategory = Object.values(ActivityLog.type).filter((type) => getCategory(type) === undefined)
    expect(typesWithoutCategory).toEqual([])
  })

  test('node definition changes are survey changes, node changes are record data', () => {
    expect(getCategory(ActivityLog.type.nodeDefCreate)).toBe(ActivityLogCategory.survey)
    expect(getCategory(ActivityLog.type.nodeDefNodesDelete)).toBe(ActivityLogCategory.survey)
    expect(getCategory(ActivityLog.type.nodeCreate)).toBe(ActivityLogCategory.recordData)
    expect(getCategory(ActivityLog.type.nodeValueUpdate)).toBe(ActivityLogCategory.recordData)
  })

  test('logs every type when no category is configured or with "all"', () => {
    expect(isActivityTypeLogged({ activityType: ActivityLog.type.nodeCreate })).toBe(true)
    expect(isActivityTypeLogged({ activityType: 'unknownType', categories: [] })).toBe(true)
    expect(isActivityTypeLogged({ activityType: ActivityLog.type.nodeCreate, categories: ['survey', 'all'] })).toBe(
      true
    )
  })

  test('logs only the types of the configured categories', () => {
    const categories = [ActivityLogCategory.survey, ActivityLogCategory.record]
    expect(isActivityTypeLogged({ activityType: ActivityLog.type.surveyPublish, categories })).toBe(true)
    expect(isActivityTypeLogged({ activityType: ActivityLog.type.recordCreate, categories })).toBe(true)
    expect(isActivityTypeLogged({ activityType: ActivityLog.type.nodeValueUpdate, categories })).toBe(false)
    expect(isActivityTypeLogged({ activityType: ActivityLog.type.chainCreate, categories })).toBe(false)
    expect(isActivityTypeLogged({ activityType: 'unknownType', categories })).toBe(false)
  })

  test('logs nothing when the activity log is disabled', () => {
    expect(isActivityTypeLogged({ activityType: ActivityLog.type.surveyCreate, disabled: true })).toBe(false)
    expect(
      isActivityTypeLogged({ activityType: ActivityLog.type.surveyCreate, disabled: true, categories: ['all'] })
    ).toBe(false)
  })

  test('reports unknown category names', () => {
    expect(getInvalidCategoryNames(['survey', 'all', 'records', 'recordData'])).toEqual(['records'])
  })
})
