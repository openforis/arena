import * as Node from '@core/record/node'
import * as Record from '@core/record/record'
import * as NodeDef from '@core/survey/nodeDef'
import * as NodeDefExpression from '@core/survey/nodeDefExpression'
import * as Survey from '@core/survey/survey'
import * as Validation from '@core/validation/validation'
import RecordsImportJob from '@server/modules/mobile/service/arenaMobileDataImport/jobs/recordsImportJob'
import * as RecordManager from '@server/modules/record/manager/recordManager'
import * as SurveyManager from '@server/modules/survey/manager/surveyManager'
import * as RB from '../../utils/recordBuilder'
import * as SB from '../../utils/surveyBuilder'
import { getContextUser } from '../config/context'

const { integer } = NodeDef.nodeDefType

describe('Arena Mobile records import: missing nodes', () => {
  let survey: any = null
  let recordCreated: any = null

  beforeAll(async () => {
    const user = getContextUser()
    survey = await SB.survey(
      user,
      SB.entity(
        'cluster',
        SB.attribute('cluster_id', integer).key(),
        SB.attribute('part_a', integer).expressions(NodeDefExpression.createExpression({ expression: 'total == 100' })),
        SB.attribute('part_b', integer),
        SB.attribute('total', integer)
          .readOnly()
          .defaultValues(NodeDefExpression.createExpression({ expression: 'part_a + part_b' }))
      )
    ).buildAndStore()

    recordCreated = await RB.record(
      user,
      survey,
      RB.entity('cluster', RB.attribute('cluster_id', 1), RB.attribute('part_a', 30), RB.attribute('part_b', 70))
    ).buildAndStore()
  })

  afterAll(async () => {
    if (survey) {
      await SurveyManager.deleteSurvey(Survey.getId(survey))
    }
  })

  test('nodes of attributes added after the record was collected are inserted, with their default values', async () => {
    const surveyId = Survey.getId(survey)
    const surveyWithRefData = await SurveyManager.fetchSurveyAndNodeDefsAndRefDataBySurveyId({
      surveyId,
      advanced: true,
    })
    const totalDefUuid = NodeDef.getUuid(Survey.getNodeDefByName('total')(surveyWithRefData))
    const partADefUuid = NodeDef.getUuid(Survey.getNodeDefByName('part_a')(surveyWithRefData))

    const record = await RecordManager.fetchRecordAndNodesByUuid({
      surveyId,
      recordUuid: Record.getUuid(recordCreated),
      fetchForUpdate: false,
    })
    const partANode = Record.getNodesByDefUuid(partADefUuid)(record)[0]
    // record uploaded from an app with an older survey version: no "total" node, "part_a" validated without it
    const nodesWithoutTotal = Object.fromEntries(
      Object.entries(Record.getNodes(record)).filter(([, node]) => Node.getNodeDefUuid(node) !== totalDefUuid)
    )
    const validationPartAInvalid = Validation.newInstance(false)
    const validation = Validation.assocFieldValidation(
      Node.getUuid(partANode),
      validationPartAInvalid
    )(Validation.newInstance(false))

    const job: any = new (RecordsImportJob as any)({ user: getContextUser(), survey: surveyWithRefData })
    job.currentRecord = { ...record, nodes: nodesWithoutTotal, validation }
    await job.cleanupCurrentRecord()

    const { currentRecord } = job
    const totalNodes = Record.getNodesByDefUuid(totalDefUuid)(currentRecord)
    expect(totalNodes.length).toBe(1)
    expect(Node.getValue(totalNodes[0])).toBe(100)

    const partAValidation = Validation.getFieldValidation(Node.getUuid(partANode))(Record.getValidation(currentRecord))
    expect(Validation.isValid(partAValidation)).toBe(true)
  })
})
