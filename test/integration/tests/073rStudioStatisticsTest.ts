import * as ActivityLog from '@common/activityLog/activityLog'
import * as ActivityLogCategories from '@common/activityLog/activityLogCategories'
import * as ProcessUtils from '@core/processUtils'
import * as NodeDef from '@core/survey/nodeDef'
import * as Survey from '@core/survey/survey'
import * as ActivityLogManager from '@server/modules/activityLog/manager/activityLogManager'
import * as SurveyManager from '@server/modules/survey/manager/surveyManager'
import * as SystemStatisticsRepository from '@server/modules/systemDashboard/repository/systemStatisticsRepository'
import * as SB from '../../utils/surveyBuilder'
import { getContextUser } from '../config/context'

const rStudioInstanceCreateLogged = ActivityLogCategories.isActivityTypeLogged({
  activityType: ActivityLog.type.rStudioInstanceCreate,
  disabled: ProcessUtils.ENV.activityLogDisabled,
  categories: ProcessUtils.ENV.activityLogCategories,
})

const logInstanceCreate = (surveyId: number, instanceId: string) =>
  ActivityLogManager.insert(
    getContextUser(),
    surveyId,
    ActivityLog.type.rStudioInstanceCreate,
    { [ActivityLog.keysContent.instanceId]: instanceId },
    false
  )

// the activity log can be disabled (or limited to other categories) in the test environment
const describeIfLogged = rStudioInstanceCreateLogged ? describe : describe.skip

describeIfLogged('RStudio statistics (073)', () => {
  let surveyId: number
  let surveyName: string

  beforeAll(async () => {
    const survey = await SB.survey(
      getContextUser(),
      SB.entity('cluster_rstudio_stats', SB.attribute('cluster_id', NodeDef.nodeDefType.integer).key())
    ).buildAndStore()
    surveyId = Survey.getId(survey)
    surveyName = Survey.getName(Survey.getSurveyInfo(survey))
  })

  afterAll(async () => {
    await SurveyManager.deleteSurvey(surveyId, {})
  })

  test('counts every instance once, in the last days, per month and per survey', async () => {
    await logInstanceCreate(surveyId, 'instance-1')
    // requested again while running: same instance
    await logInstanceCreate(surveyId, 'instance-1')
    await logInstanceCreate(surveyId, 'instance-2')

    const stats = await SystemStatisticsRepository.fetchRStudioStatistics({
      daysCount: 30,
      monthsCount: 12,
      surveysLimit: 10,
      surveyIds: [surveyId],
    })

    expect(stats.instancesCount).toBe(2)
    expect(stats.usersCount).toBe(1)
    expect(stats.monthly).toHaveLength(12)
    expect(stats.monthly.at(-1)?.instancesCount).toBe(2)
    expect(stats.monthly.slice(0, -1).every(({ instancesCount }) => instancesCount === 0)).toBe(true)
    expect(stats.surveys).toEqual([
      expect.objectContaining({ surveyId: Number(surveyId), surveyName, instancesCount: 2, usersCount: 1 }),
    ])
  })

  test('returns empty statistics without surveys', async () => {
    const stats = await SystemStatisticsRepository.fetchRStudioStatistics({
      daysCount: 30,
      monthsCount: 3,
      surveysLimit: 10,
      surveyIds: [],
    })
    expect(stats.instancesCount).toBe(0)
    expect(stats.monthly.map(({ instancesCount }) => instancesCount)).toEqual([0, 0, 0])
    expect(stats.surveys).toEqual([])
  })
})
