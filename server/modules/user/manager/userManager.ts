import type { Writable } from 'node:stream'

import {
  type ArenaAuthGroup,
  type ArenaSurvey,
  type ArenaUser,
  ArenaUuid,
  Objects,
  type UserTitle,
} from '@openforis/arena-core'

import * as ActivityLog from '@common/activityLog/activityLog'
import * as A from '@core/arena'
import * as AuthGroup from '@core/auth/authGroup'
import { Countries } from '@core/countries'
import * as DateUtils from '@core/dateUtils'
import * as StringUtils from '@core/stringUtils'
import * as Survey from '@core/survey/survey'
import * as User from '@core/user/user'
import * as UserAccessRequest from '@core/user/userAccessRequest'
import * as Validation from '@core/validation/validation'
import { db, DbClient } from '@server/db/db'
import * as DbUtils from '@server/db/dbUtils'
import * as ActivityLogRepository from '@server/modules/activityLog/repository/activityLogRepository'
import * as AuthGroupRepository from '@server/modules/auth/repository/authGroupRepository'
import * as UserAccessRequestRepository from '@server/modules/user/repository/userAccessRequestRepository'
import * as UserRepository from '@server/modules/user/repository/userRepository'
import * as UserResetPasswordRepository from '@server/modules/user/repository/userResetPasswordRepository'
import * as FlatDataWriter from '@server/utils/file/flatDataWriter'
import UnauthorizedError from '@server/utils/unauthorizedError'

import * as UserInvitationManager from './userInvitationManager'

const { groupNames } = AuthGroup

export const {
  countUsers,
  countUsersBySurveyId,
  countSystemAdministrators,
  fetchUserProfilePicture,
  fetchSystemAdministratorsEmail,
  fetchUsersIntoStream,
  fetchActiveUserUuidsWithPreferredSurveyId,
  fetchUsersWithExpiredInvitation,
  updateNamePasswordAndStatus,
  updateNameAndMergeProps,
  updatePassword,
  deleteUserPrefsSurvey,
  deleteUserMapCustomLayersSurvey,
  resetUsersPrefsSurveyCycle,
  importNewUser,
  deleteUser,
  deleteUsersWithExpiredInvitation,
} = UserRepository

export const {
  existsResetPasswordCreatedRecently,
  fetchResetPasswordUuidByUserUuid,
  findResetPasswordUserUuidByUuid,
  deleteUserResetPasswordByUuid,
  deleteUserResetPasswordExpired,
} = UserResetPasswordRepository

export const { fetchSurveyIdsOfExpiredInvitationUsers, fetchSurveysOfExpiredInvitationUsers } = AuthGroupRepository

// ==== CREATE
const _determineGroupsToAddTo = async (
  {
    user,
    userToAdd,
    group,
    surveyInfo = null,
  }: { user: ArenaUser; userToAdd: ArenaUser; group: ArenaAuthGroup; surveyInfo?: ArenaSurvey },
  client: DbClient = db
) => {
  const groupsToAdd = []
  if (
    (AuthGroup.isSurveyManagerGroup(group) || AuthGroup.getName(group) === groupNames.surveyAdmin) &&
    !User.isSurveyManager(userToAdd)
  ) {
    const surveyManagerGroup = await AuthGroupRepository.fetchGroupByName({ name: groupNames.surveyManager }, client)
    groupsToAdd.push(surveyManagerGroup)
  }
  if (AuthGroup.isSurveyGroup(group)) {
    groupsToAdd.push(group)
  } else if (AuthGroup.isSystemAdminGroup(group) && User.isSystemAdmin(user) && !User.isSystemAdmin(userToAdd)) {
    groupsToAdd.push(User.getSystemAdminGroup(user))
  } else if (AuthGroup.isSurveyManagerGroup(group) && surveyInfo) {
    // accepting user access request
    // when adding user to survey manager group, make him survey admin of the specified survey
    groupsToAdd.push(Survey.getAuthGroupAdmin(surveyInfo))
  }
  return groupsToAdd
}

/**
 * Throws an error if the group is a survey group not belonging to the specified survey.
 * @param {!object} params - The parameters.
 * @param {!object} params.user - The user performing the operation.
 * @param {!object} params.group - The group to check.
 */
const _checkGroupBelongsToSurvey = ({
  user,
  group,
  surveyInfo,
}: {
  user: ArenaUser
  group: ArenaAuthGroup
  surveyInfo: ArenaSurvey
}) => {
  if (
    AuthGroup.isSurveyGroup(group) &&
    (!surveyInfo || AuthGroup.getSurveyUuid(group) !== Survey.getUuid(surveyInfo))
  ) {
    throw new UnauthorizedError(User.getName(user))
  }
}

export const addUserToGroup = (
  {
    user,
    surveyInfo,
    group,
    userToAdd,
  }: { user: ArenaUser; surveyInfo: ArenaSurvey; group: ArenaAuthGroup; userToAdd: ArenaUser },
  client: DbClient = db
) =>
  client.tx(async (t) => {
    _checkGroupBelongsToSurvey({ user, group, surveyInfo })
    const surveyId = Survey.getIdSurveyInfo(surveyInfo)
    const userUuid = User.getUuid(userToAdd)
    const groupsToAdd = await _determineGroupsToAddTo({ user, userToAdd, group, surveyInfo }, t)
    for (const groupToAdd of groupsToAdd) {
      const groupUuid = AuthGroup.getUuid(groupToAdd)
      await AuthGroupRepository.insertUserGroup({ groupUuid, userUuid }, t) // NOSONAR

      if (AuthGroup.isSurveyGroup(groupToAdd)) {
        const logContent = {
          [ActivityLog.keysContent.uuid]: userUuid,
          [ActivityLog.keysContent.groupUuid]: groupUuid,
        }
        await ActivityLogRepository.insert(user, surveyId, ActivityLog.type.userInvite, logContent, false, t) // NOSONAR
      }
    }
  })

export const insertUser = (
  {
    user,
    email,
    password,
    status,
    group,
    name = null,
    title = null,
    profilePicture = null,
    surveyInfo = null,
    surveyCycleKey = null,
  }: {
    user: ArenaUser
    email: string
    password: string
    status: string
    group: ArenaAuthGroup
    name?: string
    title?: UserTitle
    profilePicture?: Buffer | null
    surveyInfo?: ArenaSurvey
    surveyCycleKey?: string
  },
  client: DbClient = db
) =>
  client.tx(async (t) => {
    const surveyId = surveyInfo ? Survey.getIdSurveyInfo(surveyInfo) : null

    const newUser = await UserRepository.insertUser(
      {
        email,
        password,
        status,
        name,
        title,
        profilePicture,
        surveyId,
        surveyCycleKey,
      },
      t
    )
    await addUserToGroup({ user, surveyInfo, group, userToAdd: newUser }, t)
    return newUser
  })

export const insertSystemAdminUser = (
  { email, password }: { email: string; password: string },
  client: DbClient = db
) =>
  client.tx(async (t) => {
    const status = User.userStatus.ACCEPTED
    const newUser = await UserRepository.insertUser({ email, password, status }, t)
    const userUuid = User.getUuid(newUser)
    const sysAdminGroup = await AuthGroupRepository.fetchGroupByName({ name: groupNames.systemAdmin }, t)
    const systemAdminGroupUuid = AuthGroup.getUuid(sysAdminGroup)
    await AuthGroupRepository.insertUserGroup({ groupUuid: systemAdminGroupUuid, userUuid }, t)
  })

export const generateResetPasswordUuid = async (email: string, client: DbClient = db) => {
  const user = await UserRepository.fetchUserByEmail(email, client)
  if (!user) {
    throw new Error(Validation.messageKeys.user.emailNotFound)
  }
  // if (User.isInvited(user)) {
  //   throw new Error(Validation.messageKeys.user.passwordResetNotAllowedWithPendingInvitation)
  // }
  const uuid = await UserResetPasswordRepository.insertOrUpdateResetPassword(User.getUuid(user), client)
  return { uuid, user }
}

export { insertUserAccessRequest } from '../repository/userAccessRequestRepository'

// ==== READ

const _attachAuthGroupsAndInvitationToUser = async ({
  user,
  invitationsByUserUuid = {},
  userGroups = [],
  t,
}: {
  user: ArenaUser
  invitationsByUserUuid?: Record<ArenaUuid, any>
  userGroups?: ArenaAuthGroup[]
  t?: DbClient
}) => {
  // Assoc auth groups

  const _userGroups = A.isEmpty(userGroups)
    ? await AuthGroupRepository.fetchUserGroups(User.getUuid(user), t)
    : userGroups
  let userUpdated = User.assocAuthGroups(_userGroups)(user)

  if (User.isInvited(userUpdated)) {
    const userUuid = User.getUuid(userUpdated)
    const invitation = invitationsByUserUuid[userUuid]
    const invitationValid =
      invitation || (await UserResetPasswordRepository.existsResetPasswordValidByUserUuid(userUuid, t))
    userUpdated = User.assocInvitationExpired(!invitationValid)(userUpdated)
  }

  return userUpdated
}

const _attachAuthGroupsAndInvitationToUsers = async ({
  users,
  invitationsByUserUuid = {},
  t,
}: {
  users: ArenaUser[]
  invitationsByUserUuid?: Record<ArenaUuid, any>
  t: DbClient
}) => {
  if (users.length === 0) return users

  const usersUuids = users.map(User.getUuid)

  const authGroups = await AuthGroupRepository.fetchUsersGroups(usersUuids, t)

  // index groups by user uuid: filtering all groups for every user is quadratic (slow with thousands of users)
  const authGroupsByUserUuid = {}
  for (const group of authGroups) {
    const { userUuid } = group
    authGroupsByUserUuid[userUuid] ??= []
    authGroupsByUserUuid[userUuid].push(group)
  }

  return DbUtils.runQueries(
    t,
    users.map(
      (user) => () =>
        _attachAuthGroupsAndInvitationToUser({
          user,
          invitationsByUserUuid,
          userGroups: authGroupsByUserUuid[User.getUuid(user)] ?? [],
          t,
        })
    )
  )
}

const _userFetcher =
  (fetchFn, clientArgIndex = 1) =>
  async (...args) => {
    const user = await fetchFn(...args)
    return user ? _attachAuthGroupsAndInvitationToUser({ user, t: args[clientArgIndex] }) : null
  }

export const fetchUserByEmail = _userFetcher(UserRepository.fetchUserByEmail)

export const fetchUserByUuid = _userFetcher(UserRepository.fetchUserByUuid)

export const fetchUserByUuidWithPassword = _userFetcher(UserRepository.fetchUserByUuidWithPassword)

/**
 * Fetches a system administrator (with auth groups), preferring the one with the given email.
 */
export const fetchSystemAdministrator = async (
  { preferredEmail = null }: { preferredEmail?: string | null } = {},
  client: DbClient = db
) => {
  const uuid = await UserRepository.fetchSystemAdministratorUuid({ preferredEmail }, client)
  return uuid ? fetchUserByUuid(uuid, client) : null
}

/**
 * Fetches the users (with their auth groups and invitation), optionally paginated, filtered and sorted.
 * @param {object} params - The parameters.
 * @param {boolean} [params.onlyAccepted] - Whether to fetch only the users who accepted the invitation.
 * @param {string} [params.search] - The search text.
 * @param {string} [params.sortBy] - The sort field.
 * @returns {Promise<import('@openforis/arena-core').ArenaUser[]>} - The users.
 */
export const fetchUsers = (
  {
    offset,
    onlyAccepted = false,
    limit,
    search = null,
    sortBy,
    sortOrder,
  }: {
    offset?: number
    onlyAccepted?: boolean
    limit?: number | null
    search?: string | null
    sortBy?: string | null
    sortOrder?: string | null
  },
  client: DbClient = db
) =>
  client.tx(async (t) => {
    const users = (await UserRepository.fetchUsers({ offset, onlyAccepted, limit, search, sortBy, sortOrder }, t)).map(
      User.dissocPrivateProps
    )
    return _attachAuthGroupsAndInvitationToUsers({ users, t })
  })

export const fetchUsersBySurveyId = (
  {
    surveyId,
    offset = 0,
    limit = null,
    onlyAccepted = false,
    includeSystemAdmins = false,
  }: {
    surveyId: number
    offset?: number
    limit?: number | null
    onlyAccepted?: boolean
    includeSystemAdmins?: boolean
  },
  client: DbClient = db
) =>
  client.tx(async (t) => {
    const users = (await UserRepository.fetchUsersBySurveyId({ surveyId, offset, limit, includeSystemAdmins }, t)).map(
      User.dissocPrivateProps
    )
    const usersFiltered = users.filter((user) => !onlyAccepted || User.hasAccepted(user))
    const usersUuids = usersFiltered.map(User.getUuid)
    const invitations =
      usersUuids.length > 0 ? await UserResetPasswordRepository.existResetPasswordValidByUserUuids(usersUuids, t) : []
    const invitationsByUserUuid = invitations.reduce((acc, invitation) => {
      acc[invitation.user_uuid] = invitation.result
      return acc
    }, {})
    return _attachAuthGroupsAndInvitationToUsers({ users: usersFiltered, invitationsByUserUuid, t })
  })

export const findUserByEmailAndPassword = async (
  email: string,
  password: string,
  passwordCompareFn: (password: string, hash: string) => Promise<boolean> | boolean
) => {
  const user = await UserRepository.fetchUserAndPasswordByEmail(email)

  if (user && (await passwordCompareFn(password, user.password)))
    return _attachAuthGroupsAndInvitationToUser({ user: A.dissoc('password', user) })

  return null
}

export {
  countUserAccessRequests,
  fetchUserAccessRequests,
  fetchUserAccessRequestByUuid,
  fetchUserAccessRequestByEmail,
  deleteUserAccessRequestsByEmail,
  deleteExpiredUserAccessRequests,
  updateUserAccessRequestStatus,
} from '../repository/userAccessRequestRepository'

// self-registered requests are stored as accepted
const selfRegisteredStatusExport = 'SELF_REGISTERED'

export const exportUserAccessRequestsIntoStream = async ({
  outputStream,
  fileFormat,
}: {
  outputStream: Writable
  fileFormat: string
}) => {
  const fields = [
    'email',
    ...Object.values(UserAccessRequest.keysProps).map((key) => StringUtils.toSnakeCase(key)),
    'template_name',
    'status',
    'date_created',
    'registration_complete',
    'accepted_by_name',
    'accepted_by_email',
    'date_accepted',
    'created_survey_name',
  ]

  const objectTransformer = (obj) => ({
    ...obj,
    // expand props into separate columns
    ...Object.values(UserAccessRequest.keysProps).reduce((acc, prop) => {
      const header = StringUtils.toSnakeCase(prop)
      const value = obj.props[prop]
      // export country name instead of code
      const valueTransformed =
        prop === UserAccessRequest.keysProps.country ? Countries.getCountryName({ code: value }) : value
      return {
        ...acc,
        [header]: valueTransformed,
      }
    }, {}),
    // format date_created
    date_created: DateUtils.formatDateTimeDefault(obj.date_created),
    status: obj.props?.[UserAccessRequest.keysPropsSystem.selfRegistered] ? selfRegisteredStatusExport : obj.status,
    registration_complete: obj.user_status === User.userStatus.ACCEPTED,
    date_accepted:
      obj.status === UserAccessRequest.status.ACCEPTED && obj.date_modified
        ? DateUtils.formatDateTimeDefault(obj.date_modified)
        : null,
  })

  await UserAccessRequestRepository.fetchUserAccessRequestsAsStream({
    processor: (dbStream) =>
      FlatDataWriter.writeItemsStreamToStream({
        stream: dbStream,
        outputStream,
        fields,
        options: { objectTransformer },
        fileFormat,
      }),
  })
}

// ==== UPDATE

const _insertOrDeleteUserGroup = async (
  {
    userUuid,
    authGroupsNew,
    userToUpdateOld,
    groupName,
  }: { userUuid: ArenaUuid; authGroupsNew: ArenaAuthGroup[]; userToUpdateOld: ArenaUser; groupName: string },
  client: DbClient = db
) => {
  const group = User.getAuthGroupByName(groupName)(userToUpdateOld)
  if (group) {
    // user previously associated to the group: remove user from group
    await AuthGroupRepository.deleteUserGroupByUserAndGroupUuid(
      { userUuid, groupUuid: AuthGroup.getUuid(group) },
      client
    )
  } else {
    // add user to the new group
    const groupNew = authGroupsNew.find((authGroup) => AuthGroup.getName(authGroup) === groupName)
    await AuthGroupRepository.insertUserGroup({ groupUuid: AuthGroup.getUuid(groupNew), userUuid }, client)
  }
}

const _updateUser = (
  user: ArenaUser,
  surveyId: number,
  userToUpdate: ArenaUser,
  profilePicture: Buffer | null,
  client: DbClient = db
) =>
  client.tx(async (t) => {
    const userUuid = User.getUuid(userToUpdate)
    const userToUpdateOld = await fetchUserByUuid(userUuid, t)
    const authGroupsUuidsNew = User.getAuthGroupsUuids(userToUpdate)

    const authGroupsNew = await AuthGroupRepository.fetchGroupsByUuids(authGroupsUuidsNew, t)

    // if user admin role changed, insert or delete the user auth group
    const userToUpdateWillBeSystemAdmin = authGroupsNew.some(AuthGroup.isSystemAdminGroup)
    if (userToUpdateWillBeSystemAdmin !== User.isSystemAdmin(userToUpdateOld)) {
      if (userToUpdateWillBeSystemAdmin) {
        // user will be system admin: delete all user groups and set his new group to SystemAdmin
        await AuthGroupRepository.deleteAllUserGroups(userUuid, t)
      }
      const groupName = groupNames.systemAdmin
      await _insertOrDeleteUserGroup({ userUuid, authGroupsNew, userToUpdateOld, groupName }, t)
    }
    // if user survey manager role changed, insert or delete the user auth group
    const userToUpdateWillBeSurveyManager = authGroupsNew.some(AuthGroup.isSurveyManagerGroup)
    if (userToUpdateWillBeSurveyManager !== User.isSurveyManager(userToUpdateOld)) {
      const groupName = groupNames.surveyManager
      await _insertOrDeleteUserGroup({ userUuid, authGroupsNew, userToUpdateOld, groupName }, t)
    }

    // insert or update user survey auth group relation
    if (surveyId && !userToUpdateWillBeSystemAdmin) {
      const surveyAuthGroupNew = authGroupsNew.find((authGroup) => AuthGroup.getSurveyId(authGroup) === surveyId)
      const surveyUuid = AuthGroup.getSurveyUuid(surveyAuthGroupNew)
      const groupUuid = AuthGroup.getUuid(surveyAuthGroupNew)
      const surveyAuthGroupOld = User.getAuthGroupBySurveyUuid({ surveyUuid })(userToUpdateOld)
      let authGroupProps = null
      const authGroupExtraProps = User.getAuthGroupExtraProps(userToUpdate)
      if (Objects.isNotEmpty(authGroupExtraProps)) {
        authGroupProps = { extra: authGroupExtraProps }
      }
      if (surveyAuthGroupOld) {
        await AuthGroupRepository.updateUserGroup({ surveyId, userUuid, groupUuid, props: authGroupProps }, t)
      } else {
        await AuthGroupRepository.insertUserGroup({ groupUuid, userUuid }, t)
      }
      // Log user update activity only for non system admin users
      await ActivityLogRepository.insert(user, surveyId, ActivityLog.type.userUpdate, userToUpdate, false, t)
    }

    // update user props and picture
    const userToUpdateModified = User.isSystemAdmin(user)
      ? userToUpdate
      : // restricted props can be updated only by system admins
        User.dissocRestrictedProps(userToUpdate)
    const name = User.getName(userToUpdateModified)
    const email = User.getEmail(userToUpdateModified)
    const props = User.getProps(userToUpdateModified)
    const profilePictureSet = User.isProfilePictureSet(userToUpdate)

    return UserRepository.updateUser(
      {
        userUuid,
        name,
        email,
        profilePicture,
        profilePictureSet,
        props,
      },
      t
    )
  })

export const updateUser = _userFetcher(_updateUser, 4)

export const updateUserAuthGroupExtraProps = ({
  surveyId,
  userUuid,
  extraProps,
}: {
  surveyId: number
  userUuid: ArenaUuid
  extraProps: { [key: string]: unknown }
}) => AuthGroupRepository.updateUserGroupExtraProps({ surveyId, userUuid, extraProps })

export const updateUserPrefs = (user: ArenaUser) => UserRepository.updateUserPrefs(user)

export const updateUserPrefsAndFetchGroups = async (user: ArenaUser) => ({
  ...(await updateUserPrefs(user)),
  [User.keys.authGroups]: await AuthGroupRepository.fetchUserGroups(User.getUuid(user)),
})

// ==== DELETE

export const deleteUserFromSurvey = (
  { user, userUuidToRemove, survey }: { user: ArenaUser; userUuidToRemove: ArenaUuid; survey: ArenaSurvey },
  client: DbClient = db
) =>
  client.tx((t) => {
    const surveyId = Survey.getId(survey)
    const surveyUuid = Survey.getUuid(Survey.getSurveyInfo(survey))
    return DbUtils.runQueries(t, [
      () => AuthGroupRepository.deleteUserGroupBySurveyAndUser(surveyId, userUuidToRemove, t),
      () =>
        ActivityLogRepository.insert(
          user,
          surveyId,
          ActivityLog.type.userRemove,
          { [ActivityLog.keysContent.uuid]: userUuidToRemove },
          false,
          t
        ),
      () => UserInvitationManager.updateRemovedDate({ surveyUuid, userUuidToRemove }, t),
    ])
  })
