import type { ArenaSurvey, ArenaUser, ArenaUuid } from '@openforis/arena-core'

import * as AuthGroup from '@core/auth/authGroup'
import * as Survey from '@core/survey/survey'
import * as User from '@core/user/user'
import { UserInvitation } from '@core/user/userInvitation'
import type { DbClient } from '@server/db/db'
import * as DbUtils from '@server/db/dbUtils'
import Job, { type JobParams } from '@server/job/job'
import * as AuthGroupRepository from '@server/modules/auth/repository/authGroupRepository'
import * as UserManager from '@server/modules/user/manager/userManager'
import * as UserInvitationsRepository from '@server/modules/user/repository/userInvitationRepository'
import type FileZip from '@server/utils/file/fileZip'
import * as ArenaSurveyFileZip from '../model/arenaSurveyFileZip'

const _associateToGroup = async (
  { userUuid, groupName }: { userUuid: ArenaUuid; groupName: string },
  client: DbClient
) => {
  const group = await AuthGroupRepository.fetchGroupByName({ name: groupName }, client)
  await AuthGroupRepository.insertUserGroup({ groupUuid: AuthGroup.getUuid(group), userUuid }, client)
}

const _associateToSurveyGroup = async (
  {
    survey,
    arenaSurvey,
    user,
    userUuid,
  }: { survey: ArenaSurvey; arenaSurvey: ArenaSurvey; user: ArenaUser; userUuid: ArenaUuid },
  client: DbClient
) => {
  const surveyInfo = Survey.getSurveyInfo(survey)
  const surveyUuid = Survey.getUuid(surveyInfo)

  // the user could be already associated to a group of the new survey
  // (e.g. the user performing the import is added to the survey admins when the survey is created)
  const userGroups = await AuthGroupRepository.fetchUserGroups(userUuid, client)
  if (userGroups.some((group) => AuthGroup.getSurveyUuid(group) === surveyUuid)) return

  const arenaSurveyUuid = Survey.getUuid(Survey.getSurveyInfo(arenaSurvey))

  const userGroupInImportedSurvey = User.getAuthGroupBySurveyUuid({
    surveyUuid: arenaSurveyUuid,
    defaultToMainGroup: true,
  })(user)

  const groupToAssociateToUser = Survey.getAuthGroupByName(AuthGroup.getName(userGroupInImportedSurvey))(surveyInfo)

  if (groupToAssociateToUser) {
    await AuthGroupRepository.insertUserGroup(
      { groupUuid: AuthGroup.getUuid(groupToAssociateToUser), userUuid },
      client
    )
  }
}

// Inserts a new user and associate it to the user group of the specified survey.
// It returns the newly inserted user or an already existing one, if it has the same uuid or email.
const insertUser = async (
  {
    user,
    surveyId,
    survey,
    arenaSurvey,
    arenaSurveyFileZip,
  }: { user: ArenaUser; surveyId: number; survey: ArenaSurvey; arenaSurvey: ArenaSurvey; arenaSurveyFileZip: FileZip },
  client: DbClient
) => {
  let userAlreadyExisting = false
  try {
    userAlreadyExisting = await UserManager.fetchUserByUuid(User.getUuid(user), client)
  } catch {
    userAlreadyExisting = false
  }

  if (!userAlreadyExisting) {
    userAlreadyExisting = await UserManager.fetchUserByEmail(User.getEmail(user), client)
  }

  if (User.isSystemAdmin(userAlreadyExisting)) {
    // user already existing and he's a system admin, don't do anything else
    return userAlreadyExisting
  }

  const userUuid = userAlreadyExisting ? User.getUuid(userAlreadyExisting) : User.getUuid(user)

  if (!userAlreadyExisting) {
    // insert user
    const profilePicture = await ArenaSurveyFileZip.getUserProfilePicture(arenaSurveyFileZip, userUuid)

    await UserManager.importNewUser(
      {
        surveyId,
        uuid: userUuid,
        email: User.getEmail(user),
        password: User.getPassword(user),
        status: User.getStatus(user),
        title: User.getTitle(user),
        name: User.getName(user),
        profilePicture,
      },
      client
    )
  }

  // associate user to auth group(s)

  if (User.isSystemAdmin(user)) {
    // user to insert is system admin but not yet inserted
    await _associateToGroup({ userUuid, groupName: AuthGroup.groupNames.systemAdmin }, client)
  } else {
    if (User.isSurveyManager(user) && !(userAlreadyExisting && User.isSurveyManager(userAlreadyExisting))) {
      // user to insert is survey manager (but relation with group not existing yet)
      await _associateToGroup({ userUuid, groupName: AuthGroup.groupNames.surveyManager }, client)
    }
    // associate to survey auth group
    await _associateToSurveyGroup({ survey, arenaSurvey, user, userUuid }, client)
  }
  return userAlreadyExisting || user
}

const insertInvitations = async (
  {
    survey,
    arenaSurveyFileZip,
    user,
    newUserUuidByOldUuid,
  }: {
    survey: ArenaSurvey
    arenaSurveyFileZip: FileZip
    user: ArenaUser
    newUserUuidByOldUuid: Record<ArenaUuid, any>
  },
  client: DbClient
) => {
  const userInvitations = await ArenaSurveyFileZip.getUserInvitations(arenaSurveyFileZip)
  if (userInvitations.length > 0) {
    // exclude invitations with user not in users list (user invited that never accepted the invitation)
    const userInvitationsValid = []
    userInvitations.forEach((userInvitation) => {
      const newUserUuid = newUserUuidByOldUuid[UserInvitation.getUserUuid(userInvitation)]
      if (newUserUuid) {
        const invitedBy = newUserUuidByOldUuid[UserInvitation.getInvitedBy(userInvitation)] || User.getUuid(user)
        userInvitationsValid.push({ ...userInvitation, userUuid: newUserUuid, invitedBy })
      }
    })
    if (userInvitationsValid.length > 0) {
      await UserInvitationsRepository.insertManyBatch({ survey, userInvitations: userInvitationsValid }, client)
    }
  }
}

export default class UsersImportJob extends Job {
  constructor(params?: Partial<JobParams>) {
    super('UsersImportJob', params)
  }

  // accounts, passwords and global roles come from the imported file: only system admins can restore them;
  // otherwise records are assigned to the importing user (see RecordsImportJob)
  shouldExecute() {
    return Promise.resolve(User.isSystemAdmin(this.user))
  }

  async execute() {
    const { arenaSurveyFileZip, surveyId, arenaSurvey, survey, user } = this.context

    const users = await ArenaSurveyFileZip.getUsers(arenaSurveyFileZip)
    const includingUsers = users.length > 0

    if (this.user) {
      users.push(this.user)
    }

    const insertedUsers = await DbUtils.runQueries(
      this.tx,
      users.map((user) => () => insertUser({ user, surveyId, survey, arenaSurveyFileZip, arenaSurvey }, this.tx))
    )
    // map of user uuids in the db by user uuid in the zip file being imported (users could be already inserted in the db with a different uuid)
    const newUserUuidByOldUuid = users.reduce(
      (acc, user, index) => ({ ...acc, [User.getUuid(user)]: User.getUuid(insertedUsers[index]) }),
      {}
    )

    await insertInvitations({ survey, arenaSurveyFileZip, user, newUserUuidByOldUuid }, this.tx)

    this.setContext({ users, includingUsers, newUserUuidByOldUuid })
  }
}
