import { getSurveysToMigrate } from '@server/modules/survey/service/dataMigration/allSurveysDataMigrationJob'
import { getPendingSurveyDataMigrationSteps } from '@server/modules/survey/service/dataMigration/surveyDataMigrationJob'
import { latestSurveyDataMigrationVersion } from '@server/modules/survey/service/dataMigration/surveyDataMigrationSteps'

describe('getPendingSurveyDataMigrationSteps', () => {
  it('returns all steps when the survey has no stored app version', () => {
    const steps = getPendingSurveyDataMigrationSteps({ surveyAppVersion: null })
    expect(steps).toHaveLength(12)
    expect(steps.map((step) => step.version)).toEqual([
      '2.3.20',
      '2.7.2',
      '2.8.3',
      '2.8.5',
      '2.9.8',
      '2.10.9',
      '3.0.3',
      '3.1.1',
      '3.1.2',
      '3.1.3',
      '3.1.3',
      latestSurveyDataMigrationVersion,
    ])
  })

  it('returns the 3.0.3, 3.1.1, 3.1.2, 3.1.3 and 3.1.5 steps for a survey stamped with the 3.0.2 release', () => {
    const steps = getPendingSurveyDataMigrationSteps({ surveyAppVersion: '3.0.2' })
    expect(steps.map((step) => step.version)).toEqual(['3.0.3', '3.1.1', '3.1.2', '3.1.3', '3.1.3', '3.1.5'])
  })

  it('returns the 3.1.1, 3.1.2, 3.1.3 and 3.1.5 steps for a survey stamped with the 3.1.0 release', () => {
    const steps = getPendingSurveyDataMigrationSteps({ surveyAppVersion: '3.1.0' })
    expect(steps.map((step) => step.version)).toEqual(['3.1.1', '3.1.2', '3.1.3', '3.1.3', '3.1.5'])
  })

  it('returns the 3.1.2, 3.1.3 and 3.1.5 steps for a survey stamped with the 3.1.1 release', () => {
    const steps = getPendingSurveyDataMigrationSteps({ surveyAppVersion: '3.1.1' })
    expect(steps.map((step) => step.version)).toEqual(['3.1.2', '3.1.3', '3.1.3', '3.1.5'])
  })

  it('returns the two 3.1.3 steps and the 3.1.5 step for a survey stamped with the 3.1.2 release', () => {
    const steps = getPendingSurveyDataMigrationSteps({ surveyAppVersion: '3.1.2' })
    expect(steps.map((step) => step.version)).toEqual(['3.1.3', '3.1.3', '3.1.5'])
  })

  it('returns the 3.1.5 step for a survey stamped with the 3.1.3 release', () => {
    const steps = getPendingSurveyDataMigrationSteps({ surveyAppVersion: '3.1.3' })
    expect(steps.map((step) => step.version)).toEqual(['3.1.5'])
  })

  it('returns the 3.1.5 step for a survey stamped with the 3.1.4 release', () => {
    const steps = getPendingSurveyDataMigrationSteps({ surveyAppVersion: '3.1.4' })
    expect(steps.map((step) => step.version)).toEqual(['3.1.5'])
  })

  it('returns all steps when the survey app version is older than every step', () => {
    const steps = getPendingSurveyDataMigrationSteps({ surveyAppVersion: '1.0.0' })
    expect(steps).toHaveLength(12)
  })

  it('returns no steps when the survey app version is already at the latest migration version', () => {
    const steps = getPendingSurveyDataMigrationSteps({ surveyAppVersion: latestSurveyDataMigrationVersion })
    expect(steps).toHaveLength(0)
  })

  it('returns no steps when the survey app version is newer than the latest migration version', () => {
    const steps = getPendingSurveyDataMigrationSteps({ surveyAppVersion: '99.0.0' })
    expect(steps).toHaveLength(0)
  })
})

describe('getSurveysToMigrate', () => {
  it('treats a missing/null app version as older than any migration version', () => {
    const surveys = [
      { id: 1, appVersion: null },
      { id: 2, appVersion: undefined },
    ]
    const surveysToMigrate = getSurveysToMigrate(surveys)
    expect(surveysToMigrate.map(({ id }) => id)).toEqual([1, 2])
  })

  it('excludes surveys already at or above the latest migration version', () => {
    const surveys = [
      { id: 1, appVersion: '1.0.0' },
      { id: 2, appVersion: latestSurveyDataMigrationVersion },
      { id: 3, appVersion: '99.0.0' },
    ]
    const surveysToMigrate = getSurveysToMigrate(surveys)
    expect(surveysToMigrate.map(({ id }) => id)).toEqual([1])
  })

  it('returns an empty array when every survey is up to date', () => {
    const surveys = [{ id: 1, appVersion: latestSurveyDataMigrationVersion }]
    expect(getSurveysToMigrate(surveys)).toEqual([])
  })

  it('uses the same predicate as isSurveyDataMigrationPending, so an unparseable stored app version fails safe (included, not thrown)', () => {
    const surveys = [{ id: 1, appVersion: 'not-a-version' }]
    expect(() => getSurveysToMigrate(surveys)).not.toThrow()
    expect(getSurveysToMigrate(surveys).map(({ id }) => id)).toEqual([1])
  })
})
