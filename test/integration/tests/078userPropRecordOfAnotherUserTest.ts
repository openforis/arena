import {
  type ArenaUser,
  type ArenaUserService,
  ArenaUuid,
  RecordUpdater,
  ServiceRegistry,
  ServiceType,
  Users,
} from '@openforis/arena-core'
import { ArenaServer } from '@openforis/arena-server'

import * as AuthGroup from '@core/auth/authGroup'
import * as Node from '@core/record/node'
import * as Record from '@core/record/record'
import * as NodeDef from '@core/survey/nodeDef'
import * as NodeDefExpression from '@core/survey/nodeDefExpression'
import * as Survey from '@core/survey/survey'
import { db } from '@server/db/db'
import * as RecordManager from '@server/modules/record/manager/recordManager'
import * as SurveyManager from '@server/modules/survey/manager/surveyManager'
import * as UserService from '@server/modules/user/service/userService'
import * as RB from '../../utils/recordBuilder'
import * as RecordUtils from '../../utils/recordUtils'
import * as SB from '../../utils/surveyBuilder'
import { getContextUser } from '../config/context'

// Timber transport traceability: records created by "company" users, completed by "checkpoint" users, the profile
// being a user extra prop set in the survey (userProp('profile_acces')). Arena Mobile receives the user from the
// login (and /auth/user) and the record with the node state computed for the user who last edited it.

const prefix = `user_prop_${Date.now()}`
const profilePropName = 'profile_acces'

const userUuids: ArenaUuid[] = []
let survey: any

const editableIf = (expression: string) =>
  [NodeDefExpression.createExpression({ expression })] as unknown as Record<string, unknown>[]

const profileIs = (profile: string) => `userProp('${profilePropName}') == '${profile}'`

const insertSurveyUser = async ({ name, profile }: { name: string; profile: string }): Promise<string> => {
  const userUuid: ArenaUuid = await db.one(
    `INSERT INTO "user" (name, email, status) VALUES ($1, $2, 'ACCEPTED') RETURNING uuid`,
    [name, `${prefix}_${name}@openforis-arena.org`],
    (row: { uuid: ArenaUuid }) => row.uuid
  )
  userUuids.push(userUuid)
  await db.none(
    `INSERT INTO auth_group_user (user_uuid, group_uuid)
    SELECT $1, uuid FROM auth_group WHERE survey_uuid = $2 AND name = $3`,
    [userUuid, Survey.getUuid(Survey.getSurveyInfo(survey)), AuthGroup.groupNames.dataEditor]
  )
  // as done editing the user of the survey in Arena
  await UserService.updateUserAuthGroupExtraProps({
    surveyId: Survey.getId(survey),
    userUuid,
    extraProps: { [profilePropName]: profile },
  })
  return userUuid
}

// the user as loaded by the server on login and on every authenticated request (sent to Arena Mobile)
const fetchUserAsLoggedIn = async (userUuid: ArenaUuid): Promise<ArenaUser> => {
  const userService = ServiceRegistry.getInstance().getService(ServiceType.user) as ArenaUserService
  return (await userService.get({ userUuid }))!
}

const getNodeDefUuid = (name: string): ArenaUuid => NodeDef.getUuid(Survey.getNodeDefByName(name)(survey))

const isChildEditable = (record: any, parentName: string, childName: string): boolean => {
  const [parentNode] = Record.getNodesByDefUuid(getNodeDefUuid(parentName))(record)
  return Node.isChildEditable(getNodeDefUuid(childName))(parentNode)
}

describe('userProp: record created by another user', () => {
  let companyUser: ArenaUser
  let checkpointUser: ArenaUser
  let recordUuid: ArenaUuid

  beforeAll(async () => {
    ArenaServer.initServices()
    survey = await SB.survey(
      getContextUser(),
      SB.entity(
        'transport_movement',
        SB.attribute('movement_id', NodeDef.nodeDefType.integer).key(),
        SB.attribute('profile', NodeDef.nodeDefType.text)
          .readOnly()
          .defaultValues(NodeDefExpression.createExpression({ expression: `userProp('${profilePropName}')` })),
        SB.entity(
          'shipment',
          SB.attribute('shipment_number', NodeDef.nodeDefType.text),
          SB.entity('cargo', SB.attribute('species', NodeDef.nodeDefType.text).key())
            .multiple()
            .propAdvanced(NodeDef.keysPropsAdvanced.editableIf, editableIf(profileIs('company'))),
          SB.entity('checkpoint_control', SB.attribute('control_note', NodeDef.nodeDefType.text).key())
            .multiple()
            .propAdvanced(NodeDef.keysPropsAdvanced.editableIf, editableIf(profileIs('checkpoint')))
        ).propAdvanced(
          NodeDef.keysPropsAdvanced.editableIf,
          editableIf(`${profileIs('company')} || ${profileIs('checkpoint')}`)
        )
      )
    ).buildAndStore()

    companyUser = await fetchUserAsLoggedIn(await insertSurveyUser({ name: 'company', profile: 'company' }))
    checkpointUser = await fetchUserAsLoggedIn(await insertSurveyUser({ name: 'checkpoint', profile: 'checkpoint' }))

    const record = await RB.record(
      companyUser,
      survey,
      RB.entity('transport_movement', RB.attribute('movement_id', 1), RB.entity('shipment'))
    ).buildAndStore()
    recordUuid = Record.getUuid(record)
  })

  afterAll(async () => {
    if (survey) await SurveyManager.deleteSurvey(Survey.getId(survey))
    if (userUuids.length > 0) await db.none(`DELETE FROM "user" WHERE uuid IN ($1:csv)`, [userUuids])
  })

  test('the logged in user includes the user extra props of the survey', () => {
    const surveyUuid = Survey.getUuid(Survey.getSurveyInfo(survey))
    expect(Users.getCombinedExtraProps(surveyUuid)(companyUser)[profilePropName]).toBe('company')
    expect(Users.getCombinedExtraProps(surveyUuid)(checkpointUser)[profilePropName]).toBe('checkpoint')
  })

  test('record stored with the state computed for the company user', async () => {
    const record = await RecordManager.fetchRecordAndNodesByUuid({ surveyId: Survey.getId(survey), recordUuid })
    expect(Node.getValue(RecordUtils.findNodeByPath('transport_movement/profile')(survey, record))).toBe('company')
    expect(isChildEditable(record, 'shipment', 'cargo')).toBe(true)
    expect(isChildEditable(record, 'shipment', 'checkpoint_control')).toBe(false)
  })

  test('record opened in Arena by the checkpoint user: checkpoint controls can be added', async () => {
    const record = await RecordManager.fetchRecordAndNodesByUuid({
      surveyId: Survey.getId(survey),
      recordUuid,
      user: checkpointUser,
    })
    expect(isChildEditable(record, 'transport_movement', 'shipment')).toBe(true)
    expect(isChildEditable(record, 'shipment', 'checkpoint_control')).toBe(true)
    expect(isChildEditable(record, 'shipment', 'cargo')).toBe(false)
    expect(Node.getValue(RecordUtils.findNodeByPath('transport_movement/profile')(survey, record))).toBe('checkpoint')
  })

  test('record downloaded by Arena Mobile and opened by the checkpoint user: checkpoint controls can be added', async () => {
    // records are sent to Arena Mobile as stored; the app evaluates the user dependent state again when opening them
    const recordStored = await RecordManager.fetchRecordAndNodesByUuid({ surveyId: Survey.getId(survey), recordUuid })
    const surveyFull = await SurveyManager.fetchSurveyAndNodeDefsBySurveyId({
      surveyId: Survey.getId(survey),
      advanced: true,
    })
    const record = await RecordUpdater.updateUserDependents({
      user: checkpointUser,
      survey: surveyFull,
      record: recordStored,
    })
    expect(isChildEditable(record, 'shipment', 'checkpoint_control')).toBe(true)
    expect(isChildEditable(record, 'shipment', 'cargo')).toBe(false)
  })
})
