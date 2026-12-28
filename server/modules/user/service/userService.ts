import * as fs from 'node:fs'

import {
  type ArenaAuthGroup,
  type ArenaI18n,
  type ArenaMessage,
  type ArenaSurvey,
  type ArenaUser,
  ArenaUuid,
  type ArenaValidation,
  Authorizer,
  ServiceRegistry,
  type UserTitle,
} from '@openforis/arena-core'
import { ServerServiceType, WebSocketEvent, WebSocketServer } from '@openforis/arena-server'

import { WebSocketEvents } from '@common/webSocket/webSocketEvents'
import * as AuthGroup from '@core/auth/authGroup'
import { Countries } from '@core/countries'
import * as i18nFactory from '@core/i18n/i18nFactory'
import * as ProcessUtils from '@core/processUtils'
import * as Survey from '@core/survey/survey'
import SystemError, { StatusCodes } from '@core/systemError'
import * as User from '@core/user/user'
import * as UserAccessRequest from '@core/user/userAccessRequest'
import type { UserAccessRequestAccept } from '@core/user/userAccessRequestAccept'
import * as UserAccessRequestAcceptValidator from '@core/user/userAccessRequestAcceptValidator'
import * as UserAccessRequestValidator from '@core/user/userAccessRequestValidator'
import * as UserGroupInvitation from '@core/user/userGroupInvitation'
import { UserInvitation } from '@core/user/userInvitation'
import { UserPasswordChangeForm, type UserPasswordChangeFormData } from '@core/user/userPasswordChangeForm'
import { UserPasswordChangeFormValidator } from '@core/user/userPasswordChangeFormValidator'
import * as Validation from '@core/validation/validation'
import * as ValidationResult from '@core/validation/validationResult'
import { db, DbClient } from '@server/db/db'
import * as Log from '@server/log/log'
import * as RecordManager from '@server/modules/record/manager/recordManager'
import SurveyCloneJob from '@server/modules/survey/service/clone/surveyCloneJob'
import type { UploadedFile } from '@server/utils/file/uploadedFile'
import * as Mailer from '@server/utils/mailer'
import { ReCaptchaUtils } from '@server/utils/reCaptchaUtils'
import UnauthorizedError from '@server/utils/unauthorizedError'
import * as AuthManager from '../../auth/manager/authManager'
import * as SurveyManager from '../../survey/manager/surveyManager'
import * as UserInvitationManager from '../manager/userInvitationManager'
import * as UserManager from '../manager/userManager'

import { SystemAdminUserValidator } from './systemAdminUserValidator'
import * as UserInviteService from './userInviteService'
import * as UserPasswordUtils from './userPasswordUtils'
import { UserRegistrationExpiredEmail } from './userRegistrationExpiredEmail'

const Logger = Log.getLogger('UserService')

// ====== CREATE

export const insertSystemAdminUserIfNotExisting = (client: DbClient = db) =>
  client.tx(async (t) => {
    Logger.debug('checking if admin users exist...')
    const adminsCount = await UserManager.countSystemAdministrators(t)
    if (adminsCount > 0) {
      Logger.info(`${adminsCount} admin users found; skipping admin user insert`)
      return null
    }
    const throwError = (details) => {
      throw new SystemError(`Cannot create system admin user: ${details}`)
    }
    const email = ProcessUtils.ENV.adminEmail
    const password = ProcessUtils.ENV.adminPassword
    if (!email && !password) throwError(`email or password not specified in environment variables`)

    const validation = await SystemAdminUserValidator.validate({ email, password })
    if (Validation.isNotValid(validation)) throwError(`email or password are not valid or password is unsafe`)

    const existingUser = await UserManager.fetchUserByEmail(email, t)
    if (existingUser) throwError(`user with email ${email} already exists`)

    Logger.debug(`inserting system admin user with email: ${email}`)
    const passwordEncrypted = UserPasswordUtils.encryptPassword(password)
    const user = await UserManager.insertSystemAdminUser({ email, password: passwordEncrypted }, t)
    Logger.info(`system admin user with email ${email} inserted successfully!`)
    return user
  })

/**
 * Generates a new reset password uuid.
 * It returns an object like { uuid } if the reset password uuid has been generated without problems
 * or an object like { error } if an error occurred.
 * @param {!string} email - Email of the user.
 * @param {!string} serverUrl - Address of the server.
 * @returns {Promise<{uuid?: string, error?: string}>} - The generated password reset uuid, or the error.
 */
// a new reset email is not sent before this time: the one just sent is still valid
const RESET_PASSWORD_EMAIL_COOLDOWN_MINUTES = 2

/**
 * Sends a password reset link to the user with the given email, if any. The result is the same whether the user
 * exists or not, so that it does not reveal the registered emails.
 */
export const requestPasswordReset = async ({
  email,
  reCaptchaToken,
  serverUrl,
}: {
  email: string
  reCaptchaToken?: string
  serverUrl: string
}): Promise<{ error?: string }> => {
  if (!(await ReCaptchaUtils.verifyReCaptcha({ token: reCaptchaToken }))) {
    return { error: 'validationErrors:user.invalidReCaptcha' }
  }
  const user = typeof email === 'string' ? await UserManager.fetchUserByEmail(email) : null
  if (!user) {
    Logger.debug('password reset requested for an unknown email')
    return {}
  }
  const userUuid = User.getUuid(user)
  const minutes = RESET_PASSWORD_EMAIL_COOLDOWN_MINUTES
  if (await UserManager.existsResetPasswordCreatedRecently({ userUuid, minutes })) {
    Logger.debug(`password reset email not sent again within ${minutes} minutes`)
    return {}
  }
  try {
    await db.tx(async (t) => {
      const { uuid } = await UserManager.generateResetPasswordUuid(email, t)
      const url = `${serverUrl}/guest/resetPassword/${uuid}`
      const name = User.getName(user)
      await Mailer.sendEmail({ to: email, msgKey: 'emails:userResetPassword', msgParams: { url, name } })
    })
    return {}
  } catch (error) {
    Logger.error(`error sending the password reset email: ${error?.message ?? error}`)
    return { error: 'appErrors:unexpectedServerError' }
  }
}

const _checkUserAccessRequest = async ({
  userAccessRequest,
}: {
  userAccessRequest: UserAccessRequest.UserAccessRequestSubmission
}) => {
  // verify reCaptcha
  const { reCaptchaToken } = userAccessRequest
  const reCaptchaVerified = await ReCaptchaUtils.verifyReCaptcha({ token: reCaptchaToken })
  if (!reCaptchaVerified) {
    return { error: 'validationErrors:userAccessRequest.invalidReCaptcha' }
  }
  // validate request
  const validation = await UserAccessRequestValidator.validateUserAccessRequest(userAccessRequest)
  if (!Validation.isValid(validation)) {
    return { error: 'validationErrors:userAccessRequest.invalidRequest', validation }
  }
  // verify user not already existing
  const { email } = userAccessRequest
  const existingUser = await UserManager.fetchUserByEmail(email)
  if (existingUser) {
    return { error: 'validationErrors:userAccessRequest.userAlreadyExisting', errorParams: { email } }
  }
  // verify request not already existing
  const existingRequest = await UserManager.fetchUserAccessRequestByEmail({ email })
  if (existingRequest) {
    return { error: 'validationErrors:userAccessRequest.requestAlreadySent', errorParams: { email } }
  }
  // the survey is created right away: its name must be available
  if (ProcessUtils.ENV.allowUserSelfRegistration) {
    const { surveyName } = userAccessRequest.props
    const surveysWithSameName = await SurveyManager.fetchSurveysByName(surveyName)
    if (surveysWithSameName.length > 0) {
      return { error: 'validationErrors:userAccessRequest.surveyNameAlreadyUsed', errorParams: { surveyName } }
    }
  }
  return { ok: true }
}

const _getCountryName = (countryCode?: string) => (countryCode ? Countries.getCountryName({ code: countryCode }) : '')

/**
 * Creates the account of the user and the first survey, as if a system admin accepted the access request;
 * the user receives the email with the link to complete the registration.
 */
const _registerUser = async ({
  userAccessRequest,
  serverUrl,
}: {
  userAccessRequest: UserAccessRequest.UserAccessRequestSubmission
  serverUrl: string
}): Promise<UserAccessRequestInsertResult> => {
  const { email, props } = userAccessRequest
  const acceptingUser = await UserManager.fetchSystemAdministrator({ preferredEmail: ProcessUtils.ENV.adminEmail })
  if (!acceptingUser) {
    return { error: 'validationErrors:userAccessRequest.registrationNotAvailable' }
  }
  const requestInserted = await UserManager.insertUserAccessRequest({
    userAccessRequest: {
      email,
      props: { ...props, [UserAccessRequest.keysPropsSystem.selfRegistered]: true },
    },
  })
  const i18n = await i18nFactory.createI18nAsync()
  try {
    const { validation } = await acceptUserAccessRequest({
      user: acceptingUser,
      serverUrl,
      accessRequestAccept: {
        accessRequestUuid: requestInserted.uuid,
        email,
        surveyName: props.surveyName,
        surveyLabel: i18n.t('usersView:usersAccessRequestView.acceptRequest.surveyLabelInitial'),
        role: AuthGroup.groupNames.surveyManager,
        templateUuid: props.templateUuid ?? null,
      },
      selfRegistration: true,
    })
    if (validation) {
      await UserManager.deleteUserAccessRequestsByEmail({ emails: [email] })
      return { error: 'validationErrors:userAccessRequest.invalidRequest', validation }
    }
  } catch (error) {
    await UserManager.deleteUserAccessRequestsByEmail({ emails: [email] })
    if (error.key === 'appErrors:userEmailInvalid') {
      return { error: 'validationErrors:userAccessRequest.emailNotReachable', errorParams: { email } }
    }
    Logger.error(`error registering user ${email}: ${error.stack || error}`)
    return { error: error.key ?? error.message, errorParams: error.params }
  }
  // notify the system admins (bcc: they cannot see each other's email addresses)
  const systemAdminEmails = await UserManager.fetchSystemAdministratorsEmail({
    notificationPref: User.keysPrefs.notifyOnUserSelfRegistration,
    notifyByDefault: false,
  })
  if (systemAdminEmails.length === 0) {
    return { requestInserted }
  }
  await Mailer.sendEmail({
    bcc: systemAdminEmails,
    msgKey: 'emails:userSelfRegistered',
    msgParams: { ...props, country: _getCountryName(props.country), email, serverUrl },
  }).catch((error) => Logger.error(`error notifying the registration of user ${email}: ${error}`))

  return { requestInserted }
}

type UserAccessRequestInsertResult = {
  error?: string
  errorParams?: Record<string, unknown>
  validation?: ArenaValidation
  requestInserted?: UserAccessRequest.UserAccessRequest
}

export const insertUserAccessRequest = async ({
  userAccessRequest: userAccessRequestSubmitted,
  serverUrl,
}: {
  userAccessRequest: UserAccessRequest.UserAccessRequestSubmission
  serverUrl: string
}): Promise<UserAccessRequestInsertResult> => {
  // only the props of the form can be submitted
  const userAccessRequest = {
    ...userAccessRequestSubmitted,
    props: UserAccessRequest.pickEditableProps(userAccessRequestSubmitted.props),
  }
  const requestCheck = await _checkUserAccessRequest({ userAccessRequest })
  if (requestCheck.error) {
    return requestCheck
  }
  if (ProcessUtils.ENV.allowUserSelfRegistration) {
    return _registerUser({ userAccessRequest, serverUrl })
  }
  try {
    const requestInserted = await UserManager.insertUserAccessRequest({ userAccessRequest })

    const { email, props } = userAccessRequest
    const { firstName, country: countryCode } = props
    const country = _getCountryName(countryCode)

    // send a confirmation email to the requester first, to verify that the given email address can be reached
    let rejected = []
    try {
      ;({ rejected = [] } = await Mailer.sendEmail({
        to: email,
        msgKey: 'emails:userAccessRequestConfirmation',
        msgParams: { firstName, serverUrl, supportEmail: ProcessUtils.ENV.supportEmail },
      }))
    } catch {
      // sending failed outright (transport error, provider rejection, etc.): treat like a rejected recipient
      rejected = [email]
    }
    if (rejected.length > 0) {
      await UserManager.deleteUserAccessRequestsByEmail({ emails: [email] })
      return { error: 'validationErrors:userAccessRequest.emailNotReachable', errorParams: { email } }
    }

    // send the emails only after use access request has been inserted into the db
    const systemAdminEmails = await UserManager.fetchSystemAdministratorsEmail()

    // use bcc so that system administrators cannot see each other's email addresses
    await Mailer.sendEmail({
      bcc: systemAdminEmails,
      msgKey: 'emails:userAccessRequest',
      msgParams: { ...props, country, email, serverUrl },
    })
    return { requestInserted }
  } catch (error) {
    return { error: error.message }
  }
}

type RegistrationInfo = {
  title?: string
  firstName?: string
  lastName?: string
  institution?: string
  country?: string
}

const _getRegistrationInfo = (accessRequest: UserAccessRequest.UserAccessRequest): RegistrationInfo => {
  const { title, firstName, lastName, institution, country } = accessRequest.props ?? {}
  return { title, firstName, lastName, institution, country }
}

const _getFullName = ({ firstName, lastName }: RegistrationInfo): string =>
  [firstName, lastName].filter(Boolean).join(' ').trim()

const _fetchSurveyTemplateId = async ({ user, templateUuid }: { user: ArenaUser; templateUuid: ArenaUuid }) => {
  const templates = await SurveyManager.fetchUserSurveysInfo({ user, draft: false, template: true })
  const template = templates.find((t) => Survey.getUuid(t) === templateUuid)
  return template ? Survey.getId(template) : null
}

const _insertOrCloneSurvey = async ({
  user,
  surveyInfoTarget,
  templateUuid,
}: {
  user: ArenaUser
  surveyInfoTarget: ArenaSurvey
  templateUuid: ArenaUuid
}) => {
  const templateId = templateUuid ? await _fetchSurveyTemplateId({ user, templateUuid }) : null
  if (templateId) {
    const job = new SurveyCloneJob({ user, surveyId: templateId, surveyInfoTarget })
    await job.start() // do not clone survey under the same transaction; if job fails, the temporary survey will be deleted automatically;
    if (job.isFailed()) {
      throw new SystemError('systemError.userAccessRequest.acceptFailed.errorCloningTemplate', { templateUuid })
    } else {
      const surveyId = job.result.surveyId
      return await SurveyManager.fetchSurveyById({ surveyId, draft: true })
    }
  }
  // Insert survey out of the caller's transaction: SurveyManager.insertSurvey creates the survey data
  // schema using its own separate db connections, so it must not run inside a transaction held open by
  // the caller (same connection-pool starvation risk migrateSurveySchema was fixed for elsewhere).
  return await SurveyManager.insertSurvey({ user, surveyInfo: surveyInfoTarget, updateUserPrefs: false })
}

type UserAccessRequestAcceptResult = {
  validation?: ArenaValidation
  survey?: ArenaSurvey
  userInvited?: ArenaUser
}

export const acceptUserAccessRequest = async ({
  user,
  serverUrl,
  accessRequestAccept,
  selfRegistration = false,
}: {
  user: ArenaUser
  serverUrl: string
  accessRequestAccept: UserAccessRequestAccept
  // accepted automatically: the user gets the registration email and no one is stored as accepting user
  selfRegistration?: boolean
}): Promise<UserAccessRequestAcceptResult> => {
  const { accessRequestUuid, surveyName, surveyLabel, role, templateUuid = null } = accessRequestAccept

  // 1) validation
  // check access request exists
  const accessRequestDb = await UserManager.fetchUserAccessRequestByUuid({ uuid: accessRequestUuid })
  if (!accessRequestDb) {
    return {
      validation: Validation.newInstance(false, {}, [
        ValidationResult.newInstance(Validation.messageKeys.userAccessRequestAccept.accessRequestNotFound),
      ]),
    }
  }

  const { email, status: accessRequestStatus } = accessRequestDb

  // check access request not processed already
  if (accessRequestStatus !== UserAccessRequest.status.CREATED) {
    return {
      validation: Validation.newInstance(false, {}, [
        ValidationResult.newInstance(Validation.messageKeys.userAccessRequestAccept.accessRequestAlreadyProcessed),
      ]),
    }
  }

  // validate survey name
  const surveyInfosWithSameName = await SurveyManager.fetchSurveysByName(surveyName)
  const validation = await UserAccessRequestAcceptValidator.validateUserAccessRequestAccept({
    accessRequestAccept,
    surveyInfosWithSameName,
  })
  if (Validation.isNotValid(validation)) {
    return { validation }
  }

  // 2) insert or clone survey (out of the transaction below; see _insertOrCloneSurvey)
  const surveyInfoTarget = Survey.newSurvey({
    ownerUuid: User.getUuid(user),
    name: surveyName,
    label: surveyLabel,
    languages: ['en'],
  })

  let survey = await _insertOrCloneSurvey({ user, surveyInfoTarget, templateUuid })
  const surveyId = Survey.getId(survey)

  try {
    return await db.tx(async (t) => {
      // 3) find group to associate to the user
      let group = null
      const systemGroupNames: string[] = [AuthGroup.groupNames.systemAdmin, AuthGroup.groupNames.surveyManager]
      if (systemGroupNames.includes(role)) {
        group = await AuthManager.fetchGroupByName({ name: role }, t)
      } else {
        const surveyGroups = await AuthManager.fetchSurveyGroups(surveyId, t)
        group = surveyGroups.find((surveyGroup) => AuthGroup.getName(surveyGroup) === role)
      }

      // 4) invite user to that group and send email
      const { invitedUsers } = await UserInviteService.inviteUsers(
        {
          user,
          surveyId,
          surveyCycleKey: Survey.cycleOneKey,
          invitation: UserGroupInvitation.newUserGroupInvitation(email, AuthGroup.getUuid(group)),
          serverUrl,
          newUserMsgKey: selfRegistration ? 'emails:userSelfRegistration' : undefined,
        },
        t
      )
      const userInvited = invitedUsers[0]
      const surveyOwnerUuid = User.getUuid(userInvited)

      // the user completes the registration later (password or external login): keep the info of the request
      if (!User.hasAccepted(userInvited)) {
        const registrationInfo = _getRegistrationInfo(accessRequestDb)
        await UserManager.updateNameAndMergeProps(
          {
            userUuid: surveyOwnerUuid,
            name: _getFullName(registrationInfo),
            props: {
              title: registrationInfo.title,
              institution: registrationInfo.institution,
              country: registrationInfo.country,
            },
          },
          t
        )
      }

      await SurveyManager.updateSurveyOwner({ user, surveyId, ownerUuid: surveyOwnerUuid, system: true }, t)

      // only an explicit acceptance (by a system admin) marks the request as accepted, not any invitation
      await UserManager.updateUserAccessRequestStatus(
        { email, status: UserAccessRequest.status.ACCEPTED, userUuid: selfRegistration ? null : User.getUuid(user) },
        t
      )
      survey = Survey.assocOwnerUuid(surveyOwnerUuid)(survey)

      return { survey, userInvited }
    })
  } catch (error) {
    // The survey was already created (committed) outside of this failed transaction; clean it up so a
    // failed access request acceptance doesn't leave an orphaned survey/schema behind.
    Logger.error(`error accepting user access request, cleaning up survey ${surveyId}: ${error.stack || error}`)
    await SurveyManager.deleteSurvey(surveyId, { deleteUserPrefs: true }).catch((cleanupError) => {
      Logger.error(
        `error cleaning up survey ${surveyId} after failed access request acceptance: ${
          cleanupError.stack || cleanupError
        }`
      )
    })
    throw error
  }
}

// ====== READ

export const {
  countUsers,
  countUsersBySurveyId,
  exportUserAccessRequestsIntoStream,
  fetchUsers,
  fetchUserByUuid,
  fetchUserByEmail,
  fetchUserByUuidWithPassword,
  fetchUsersBySurveyId,
  fetchUserProfilePicture,
  countUserAccessRequests,
  fetchUserAccessRequests,
} = UserManager

export { fetchUserSurveysCount } from '../repository/userRepository'

export const findResetPasswordUserByUuid = async (resetPasswordUuid: ArenaUuid) => {
  const userUuid = await UserManager.findResetPasswordUserUuidByUuid(resetPasswordUuid)
  return userUuid ? UserManager.fetchUserByUuid(userUuid) : null
}

export const { fetchUserInvitationsBySurveyUuid } = UserInvitationManager

/**
 * Checks if a survey user (not a system admin) can get the invitation (password reset) link of a pending user.
 * The link sets the password of the whole account: the pending user must not be a system admin and must have roles
 * and invitations only in this survey; the global survey manager role is accepted only together with the survey admin
 * role of this survey, because inviting a survey admin grants it.
 * @param {!object} params - The parameters.
 * @param {!object} params.userToInvite - The pending user (with auth groups).
 * @returns {Promise<boolean>} - True if the link can be returned to a survey user.
 */
const _canSurveyUserGetResetPasswordUrl = ({
  userToInvite,
  surveyInfo,
}: {
  userToInvite: ArenaUser
  surveyInfo: ArenaSurvey
}) => {
  const surveyUuid = Survey.getUuid(surveyInfo)
  if (User.isSurveyManager(userToInvite)) {
    const surveyGroup = User.getAuthGroupBySurveyUuid({ surveyUuid })(userToInvite)
    if (AuthGroup.getName(surveyGroup) !== AuthGroup.groupNames.surveyAdmin) {
      return Promise.resolve(false)
    }
  }
  return UserInviteService.isUserInvolvedOnlyInSurvey({ userToInvite, surveyUuid })
}

/**
 * Throws an error if the user cannot get the invitation link of the specified user in the specified survey.
 * @param {!object} params - The parameters.
 * @param {!object} params.user - The user requesting the link.
 * @param {!string} params.userUuid - UUID of the invited user.
 */
const _checkCanGetSurveyUserResetPasswordUrl = async ({
  user,
  userUuid,
  surveyId,
}: {
  user: ArenaUser
  userUuid: ArenaUuid
  surveyId: number
}) => {
  const surveyInfo = Survey.getSurveyInfo(await SurveyManager.fetchSurveyById({ surveyId }))
  const surveyUuid = Survey.getUuid(surveyInfo)
  const invitation = await UserInvitationManager.fetchUserInvitationBySurveyAndUserUuid({ surveyUuid, userUuid })
  if (!invitation || UserInvitation.hasBeenRemoved(invitation)) {
    throw new SystemError('appErrors:userNotInvitedToSurvey', {}, StatusCodes.NOT_FOUND)
  }
  // the reset password token of a user who already accepted can come from a "forgot password" request
  const userToInvite = await UserManager.fetchUserByUuid(userUuid)
  if (!User.isInvited(userToInvite)) {
    throw new SystemError('appErrors:userNotInvitedToSurvey', {}, StatusCodes.NOT_FOUND)
  }
  if (!User.isSystemAdmin(user) && !(await _canSurveyUserGetResetPasswordUrl({ userToInvite, surveyInfo }))) {
    throw new SystemError('appErrors:userInvitationLinkNotAvailable', {}, StatusCodes.FORBIDDEN)
  }
}

/**
 * Returns the reset password (or invitation) URL of a user.
 * @param {!object} params - The parameters.
 * @param {!object} params.user - The user requesting the URL.
 * @param {!string} params.serverUrl - Address of the server.
 * @param {!string} params.userUuid - UUID of the user whose URL is requested.
 * @param {number} [params.surveyId] - ID of the survey the user has been invited to (required for non system admins).
 * @returns {Promise<string>} - The reset password URL.
 */
export const fetchResetPasswordUrl = async ({
  user,
  serverUrl,
  userUuid,
  surveyId = null,
}: {
  user: ArenaUser
  serverUrl: string
  userUuid: ArenaUuid
  surveyId?: number
}) => {
  if (surveyId) {
    await _checkCanGetSurveyUserResetPasswordUrl({ user, userUuid, surveyId })
  } else if (!User.isSystemAdmin(user)) {
    throw new UnauthorizedError(User.getName(user))
  }
  const resetPasswordUuid = await UserManager.fetchResetPasswordUuidByUserUuid(userUuid)
  return UserInviteService.getResetPasswordUrl({ serverUrl, uuid: resetPasswordUuid })
}

// ====== INSERT

export const insertUser = async ({
  user,
  userToInsert,
  profilePicture = null,
}: {
  user: ArenaUser
  userToInsert: ArenaUser
  profilePicture?: Buffer | null
}) => {
  const email = User.getEmail(userToInsert)
  const status = User.userStatus.ACCEPTED
  const passwordPlain = User.getPassword(userToInsert)
  const passwordEncrypted = passwordPlain ? UserPasswordUtils.encryptPassword(passwordPlain) : null
  const name = User.getName(userToInsert)
  const title = User.getTitle(userToInsert)
  const group = await AuthManager.fetchGroupByName({ name: AuthGroup.groupNames.surveyManager })
  return UserManager.insertUser({
    user,
    email,
    password: passwordEncrypted,
    status,
    group,
    name,
    title,
    profilePicture,
  })
}

// ====== UPDATE

/**
 * Checks if user has permission to assign global roles (system admin, survey manager).
 * @param {!object} params - Parameters object.
 * @param {!object} params.user - The user performing the update.
 * @param {!object} params.userToUpdateOld - The user being updated before changes.
 * @param {!Array} params.authGroupsNew - The new auth groups for the user being updated.
 * @returns {boolean} True if user can assign the given roles, false otherwise.
 */
const _canAssignGlobalRoles = ({
  user,
  userToUpdateOld,
  authGroupsNew,
}: {
  user: ArenaUser
  userToUpdateOld: ArenaUser
  authGroupsNew: ArenaAuthGroup[]
}) => {
  if (User.isSystemAdmin(user)) {
    return true
  }

  const userToUpdateWasSurveyManager = User.isSurveyManager(userToUpdateOld)
  const userToUpdateWillBeSystemAdmin = authGroupsNew.some(AuthGroup.isSystemAdminGroup)
  const userToUpdateWillBeSurveyManager = authGroupsNew.some(AuthGroup.isSurveyManagerGroup)

  // Non-system admins cannot assign system admin role
  if (userToUpdateWillBeSystemAdmin) {
    return false
  }

  // Non-system admins cannot edit other system admins
  if (User.isSystemAdmin(userToUpdateOld)) {
    return false
  }

  // Non-system admins cannot grant or revoke the survey manager role
  if (userToUpdateWasSurveyManager !== userToUpdateWillBeSurveyManager) {
    return false
  }

  return true
}

/**
 * Checks if user has permission to edit survey-specific role and email.
 * @param {!object} params - Parameters object.
 * @param {!object} params.user - The user performing the update.
 * @param {!object} params.userToUpdateOld - The user being updated before changes.
 * @param {!object} params.userToUpdate - The user being updated with new values.
 * @param {!Array} params.authGroupsNew - The new auth groups for the user being updated.
 * @throws {SystemError} If more than one survey group found for the user.
 * @throws {UnauthorizedError} If user lacks permission to edit group or email.
 */
const _checkCanUpdateSurveyRoleAndEmail = async ({
  user,
  surveyId,
  userToUpdateOld,
  userToUpdate,
  authGroupsNew,
}: {
  user: ArenaUser
  surveyId: number
  userToUpdateOld: ArenaUser
  userToUpdate: ArenaUser
  authGroupsNew: ArenaAuthGroup[]
}) => {
  const surveyAuthGroupsNew = authGroupsNew.filter((authGroup) => AuthGroup.getSurveyId(authGroup) === surveyId)
  if (surveyAuthGroupsNew.length > 1) {
    throw new SystemError(`cannot have more than 1 survey group for user (${surveyAuthGroupsNew.length} found)`)
  }

  const survey = await SurveyManager.fetchSurveyById({ surveyId })
  const surveyInfo = Survey.getSurveyInfo(survey)

  const authGroupNew = surveyAuthGroupsNew.length > 0 ? surveyAuthGroupsNew[0] : null
  const authGroupOld = User.getAuthGroupBySurveyUuid({ surveyUuid: Survey.getUuid(surveyInfo) })(userToUpdateOld)

  // Check if group has changed and user can edit group
  const groupChanged = AuthGroup.getUuid(authGroupOld) !== AuthGroup.getUuid(authGroupNew)
  if (groupChanged && !Authorizer.canEditUserGroup(user, surveyInfo, userToUpdateOld)) {
    throw new UnauthorizedError(User.getName(user))
  }

  // Check if email has changed and user can edit email
  const emailChanged = User.getEmail(userToUpdateOld) !== User.getEmail(userToUpdate)
  if (emailChanged && !Authorizer.canEditUserEmail(user)) {
    throw new UnauthorizedError(User.getName(user))
  }
}

const _checkCanUpdateUser = async ({
  user,
  surveyId,
  userToUpdate,
  userToUpdateOld = null,
}: {
  user: ArenaUser
  surveyId: number
  userToUpdate: ArenaUser
  userToUpdateOld?: ArenaUser
}) => {
  const userToUpdateOldData = userToUpdateOld || (await UserManager.fetchUserByUuid(User.getUuid(userToUpdate)))
  const authGroupsNew = await AuthManager.fetchGroupsByUuids(User.getAuthGroupsUuids(userToUpdate))

  // Check global role assignment permissions
  if (!_canAssignGlobalRoles({ user, userToUpdateOld: userToUpdateOldData, authGroupsNew })) {
    throw new UnauthorizedError(User.getName(user))
  }

  // Check survey-specific permissions if updating survey membership
  if (surveyId) {
    await _checkCanUpdateSurveyRoleAndEmail({
      user,
      surveyId,
      userToUpdateOld: userToUpdateOldData,
      userToUpdate,
      authGroupsNew,
    })
  } else if (User.getEmail(userToUpdateOldData) !== User.getEmail(userToUpdate) && !Authorizer.canEditUserEmail(user)) {
    // email can be changed only by system admins, even outside a survey
    throw new UnauthorizedError(User.getName(user))
  }
}

export const updateUser = async (
  user: ArenaUser,
  surveyId: number,
  userToUpdate: ArenaUser,
  file: UploadedFile | null
) => {
  const userToUpdateUuid = User.getUuid(userToUpdate)
  const userToUpdateOld = surveyId ? await UserManager.fetchUserByUuid(userToUpdateUuid) : null

  await _checkCanUpdateUser({ user, surveyId, userToUpdate, userToUpdateOld })

  // Get profile picture
  const profilePicture = file ? fs.readFileSync(file.tempFilePath) : null
  const updatedUser = await UserManager.updateUser(user, surveyId, userToUpdate, profilePicture)

  if (surveyId) {
    const survey = await SurveyManager.fetchSurveyById({ surveyId })
    const surveyInfo = Survey.getSurveyInfo(survey)
    const surveyUuid = Survey.getUuid(surveyInfo)
    const userToUpdateUpdated = await UserManager.fetchUserByUuid(userToUpdateUuid)

    const authGroupOld = User.getAuthGroupBySurveyUuid({ surveyUuid })(userToUpdateOld)
    const authGroupUpdated = User.getAuthGroupBySurveyUuid({ surveyUuid })(userToUpdateUpdated)

    if (AuthGroup.getUuid(authGroupOld) !== AuthGroup.getUuid(authGroupUpdated)) {
      WebSocketServer.notifyUser(userToUpdateUuid, WebSocketEvents.userRoleUpdate, { surveyId, userRoleChanged: true })
    }
  }

  return updatedUser
}

// info given in the accepted access request (or self-registration) of a user not registered yet
const _fetchRegistrationInfo = async (user: ArenaUser): Promise<RegistrationInfo | null> => {
  if (!user || User.hasAccepted(user)) return null
  const accessRequest = await UserManager.fetchUserAccessRequestByEmail({ email: User.getEmail(user) })
  if (accessRequest?.status !== UserAccessRequest.status.ACCEPTED) return null
  return _getRegistrationInfo(accessRequest)
}

/**
 * Fetches the user of a password reset (invitation) and the info given in the access request, if any.
 */
export const fetchResetPasswordUserAndRegistrationInfo = async (resetPasswordUuid: ArenaUuid) => {
  const user = await findResetPasswordUserByUuid(resetPasswordUuid)
  const registrationInfo = await _fetchRegistrationInfo(user)
  return { user, registrationInfo }
}

/**
 * Saves the personal info of an invited user who is about to complete the registration with an external login
 * provider (it only sets the name): the info given in an access request is already saved.
 */
export const updateResetPasswordUserInfo = async ({
  uuid: resetPasswordUuid,
  title,
  firstName,
  lastName,
  institution,
  country,
}: {
  uuid: ArenaUuid
  title?: string
  firstName?: string
  lastName?: string
  institution?: string
  country?: string
}): Promise<boolean> => {
  const { user, registrationInfo } = await fetchResetPasswordUserAndRegistrationInfo(resetPasswordUuid)
  if (!user || User.hasAccepted(user)) return false
  if (registrationInfo) {
    // only the title can be missing (older requests)
    if (!registrationInfo.title && title) {
      await UserManager.updateNameAndMergeProps({
        userUuid: User.getUuid(user),
        name: _getFullName(registrationInfo),
        props: { title },
      })
    }
    return true
  }
  const name = _getFullName({ firstName, lastName })
  if (!name) return false
  await UserManager.updateNameAndMergeProps({
    userUuid: User.getUuid(user),
    name,
    props: { title, institution, country },
  })
  return true
}

export const resetPassword = async ({
  uuid: resetPasswordUuid,
  name,
  password,
  title,
  institution,
  country,
}: {
  uuid: ArenaUuid
  name: string
  password: string
  title: UserTitle
  institution?: string
  country?: string
}) => {
  const { user, registrationInfo } = await fetchResetPasswordUserAndRegistrationInfo(resetPasswordUuid)
  if (user) {
    // the info given in the access request cannot be changed while completing the registration
    const info = registrationInfo
      ? {
          ...registrationInfo,
          name: _getFullName(registrationInfo),
          // older requests have no title: the one chosen now is used
          title: registrationInfo.title || title,
        }
      : { name, title, institution, country }
    const passwordEncrypted = UserPasswordUtils.encryptPassword(password)
    await db.tx(async (t) => {
      await UserManager.updateNamePasswordAndStatus(
        {
          userUuid: User.getUuid(user),
          name: info.name,
          password: passwordEncrypted,
          status: User.userStatus.ACCEPTED,
          title: info.title as UserTitle,
          institution: info.institution,
          country: info.country,
        },
        t
      )
      await UserManager.deleteUserResetPasswordByUuid(resetPasswordUuid, t)
    })
  } else {
    throw new Error(`User password reset not found or expired: ${resetPasswordUuid}`)
  }
}

export const updateUserAuthGroupExtraProps = ({
  surveyId,
  userUuid,
  extraProps,
}: {
  surveyId: number
  userUuid: ArenaUuid
  extraProps: { [key: string]: unknown }
}) => UserManager.updateUserAuthGroupExtraProps({ surveyId, userUuid, extraProps })

export const updateUserPassword = async ({
  user,
  passwordChangeForm,
}: {
  user: ArenaUser
  passwordChangeForm: UserPasswordChangeFormData
}) => {
  const userUuid = User.getUuid(user)
  const userToUpdateUuid = UserPasswordChangeForm.getUserUuid(passwordChangeForm) ?? userUuid
  const isSystemAdmin = User.isSystemAdmin(user)
  const editingSameUser = userUuid === userToUpdateUuid
  if (!editingSameUser && !isSystemAdmin) {
    throw new UnauthorizedError(User.getName(user))
  }
  const oldUser = await UserManager.fetchUserByUuidWithPassword(userToUpdateUuid)
  const oldPasswordEncrypted = User.getPassword(oldUser)
  // users signing in only with an external provider have no password to confirm
  const oldPasswordCheck = !isSystemAdmin && Boolean(oldPasswordEncrypted)
  const validation = await UserPasswordChangeFormValidator.validate(passwordChangeForm, {
    includeOldPassword: oldPasswordCheck,
  })
  if (Validation.isNotValid(validation)) {
    return validation
  }
  if (oldPasswordCheck) {
    const oldPasswordParam = UserPasswordChangeForm.getOldPassword(passwordChangeForm)
    if (!UserPasswordUtils.comparePassword(oldPasswordParam, oldPasswordEncrypted)) {
      // password not matching the existing one
      return Validation.newInstance(false, {
        [UserPasswordChangeForm.keys.oldPassword]: Validation.newInstance(false, {}, [
          ValidationResult.newInstance(Validation.messageKeys.userPasswordChange.oldPasswordWrong),
        ]),
      })
    }
  }
  // store new password
  const newPassword = UserPasswordChangeForm.getNewPassword(passwordChangeForm)
  const newPasswordEncrypted = UserPasswordUtils.encryptPassword(newPassword)
  await UserManager.updatePassword({ userUuid: userToUpdateUuid, password: newPasswordEncrypted })

  return null // no validation errors => ok
}

// DELETE
export const { deleteUserResetPasswordExpired } = UserManager

export const deleteUserFromSurvey = async ({
  user,
  userUuidToRemove,
  surveyId,
}: {
  user: ArenaUser
  userUuidToRemove: ArenaUuid
  surveyId: number
}) => {
  const userToDelete = await db.tx(async (t) => {
    const survey = await SurveyManager.fetchSurveyById({ surveyId, draft: true }, t)
    const userToDeleteData = await UserManager.fetchUserByUuid(userUuidToRemove, t)
    const userPreferredSurveyId = User.getPrefSurveyCurrent(userToDeleteData)

    await UserManager.deleteUserFromSurvey({ user, userUuidToRemove, survey }, t)

    if (String(userPreferredSurveyId) === String(surveyId)) {
      await UserManager.deleteUserPrefsSurvey({ userUuid: userUuidToRemove, surveyId }, t)
    }

    // the layers of the user in that survey go whatever the current survey is
    await UserManager.deleteUserMapCustomLayersSurvey({ userUuid: userUuidToRemove, surveyId }, t)

    await RecordManager.updateRecordsOwner(
      { surveyId, fromOwnerUuid: userUuidToRemove, toOwnerUuid: User.getUuid(user) },
      t
    )

    if (User.hasAccepted(userToDeleteData)) {
      // Send email
      const surveyInfo = Survey.getSurveyInfo(survey)
      const msgParams = {
        name: User.getName(userToDeleteData),
        surveyName: Survey.getName(surveyInfo),
        surveyLabel: Survey.getDefaultLabel(surveyInfo),
      }
      await Mailer.sendEmail({ to: User.getEmail(userToDeleteData), msgKey: 'emails:userDeleted', msgParams })
    }

    return userToDeleteData
  })

  // Notify user only if transaction commits successfully
  WebSocketServer.notifyUser(userUuidToRemove, WebSocketEvents.userRemovedFromSurvey, { surveyId, userRemoved: true })

  return userToDelete
}

export const deleteUser = ({ user, userUuidToDelete }: { user: ArenaUser; userUuidToDelete: ArenaUuid }) =>
  db.tx(async (t) => {
    if (User.getUuid(user) === userUuidToDelete) {
      throw new SystemError('appErrors:userCannotDeleteSelf', {}, StatusCodes.BAD_REQUEST)
    }

    const userToDelete = await UserManager.fetchUserByUuid(userUuidToDelete, t)
    if (!userToDelete) {
      throw new SystemError('appErrors:userNotFound', { userUuid: userUuidToDelete }, StatusCodes.NOT_FOUND)
    }

    if (User.isSystemAdmin(userToDelete)) {
      const adminsCount = await UserManager.countSystemAdministrators(t)
      if (adminsCount <= 1) {
        throw new SystemError('appErrors:userCannotDeleteLastSystemAdmin', {}, StatusCodes.CONFLICT)
      }
    }

    // Surveys the target owns block deletion at the DB level (survey.owner_uuid has no ON DELETE
    // action). Blocked, not auto-reassigned: transferring survey ownership is too significant to do
    // silently as a side effect of deleting an account. Use the unfiltered FK-scoped count (not the
    // UI listing query), since that listing excludes templates/temporary surveys and can miss surveys
    // the target owns but isn't a member of -- letting them slip past this check and hit the FK
    // violation at DELETE time instead.
    const ownedSurveysCount = await SurveyManager.countOwnedSurveys({ user: userToDelete }, t)
    if (ownedSurveysCount > 0) {
      throw new SystemError('appErrors:userCannotDeleteOwnsSurveys', { count: ownedSurveysCount }, StatusCodes.CONFLICT)
    }

    // Messages the target authored block deletion the same way (message.created_by_user_uuid has no
    // ON DELETE action). MessageService has no by-author query, so fetch all and filter.
    const messageService = ServiceRegistry.getInstance().getService(ServerServiceType.message) as unknown as {
      getAll(client?: DbClient): Promise<ArenaMessage[]>
    }
    const messages = await messageService.getAll(t)
    const ownMessagesCount = messages.filter((message) => message.createdByUserUuid === userUuidToDelete).length
    if (ownMessagesCount > 0) {
      throw new SystemError('appErrors:userCannotDeleteHasMessages', { count: ownMessagesCount }, StatusCodes.CONFLICT)
    }

    // Records the target owns (record.owner_uuid) also block deletion, and can't be nulled out
    // (NOT NULL) -- reassign them to the acting admin. Iterate every survey in the instance rather
    // than the membership-filtered listing query, since that listing can miss surveys the target owns
    // (or owned) records in without being a current member -- e.g. a template/temporary survey, or a
    // membership that was removed after the records were created. A no-op for surveys where the
    // target owns no records, so safe to call unconditionally; no more expensive than the FK check
    // Postgres already has to run against every survey schema to allow the delete at all.
    const allSurveyIds = await SurveyManager.fetchAllSurveyIds(t)
    for (const surveyId of allSurveyIds) {
      /* NOSONAR */ await RecordManager.updateRecordsOwner(
        { surveyId, fromOwnerUuid: userUuidToDelete, toOwnerUuid: User.getUuid(user) },
        t
      )
    }

    Logger.info(
      `user ${User.getEmail(user)} [${User.getUuid(user)}] deleted user ${User.getEmail(userToDelete)} ` +
        `[${userUuidToDelete}]; records owned by the deleted user were reassigned to the acting admin, ` +
        `checking ${allSurveyIds.length} surveys`
    )

    // Everything else (sessions, tokens, 2FA, group membership, activity log, invitations this user
    // sent/received, access requests they processed) is cleaned up by the existing ON DELETE CASCADE
    // foreign keys in arena-server's schema -- see the spec's "Cascade side effects" section.
    return UserManager.deleteUser(userUuidToDelete, t)
  })

// returns name and label of the survey if deleted, null otherwise
const _deleteUntouchedSurvey = async ({ surveyId }: { surveyId: number }, client: DbClient) => {
  try {
    const recordsCount = await RecordManager.countAllRecordsBySurveyId({ surveyId }, client)
    if (recordsCount > 0) {
      Logger.debug(`survey ${surveyId} not deleted: it has ${recordsCount} records`)
      return null
    }
    // only name and label are read: a pending data migration must not prevent the deletion
    const survey = await SurveyManager.fetchSurveyById({ surveyId, draft: true, skipMigrationCheck: true }, client)
    const surveyInfo = Survey.getSurveyInfo(survey)
    await SurveyManager.deleteSurvey(surveyId, { deleteUserPrefs: true }, client)
    return { surveyId, name: Survey.getName(surveyInfo), label: Survey.getDefaultLabel(surveyInfo) }
  } catch (error) {
    Logger.error(`error deleting survey ${surveyId}: ${String(error)}`)
    return null
  }
}

const _deleteUntouchedSurveysOfExpiredInvitationUsers = async (client: DbClient) => {
  const surveys = await UserManager.fetchSurveysOfExpiredInvitationUsers(client)
  Logger.info(
    `IDs of untouched surveys of users with expired invitation to delete: ${surveys.map(({ surveyId }) => surveyId)}`
  )
  const deletedSurveys = []
  // one at a time: every deletion drops a schema and the client could be a transaction
  for (const { surveyId, userUuid } of surveys) {
    const deletedSurvey = await _deleteUntouchedSurvey({ surveyId }, client) // NOSONAR
    if (deletedSurvey) {
      deletedSurveys.push({ ...deletedSurvey, userUuid })
    }
  }
  return deletedSurveys
}

// a failure sending the email must not interrupt the cleanup
const _notifyUserRegistrationExpired = async ({
  user,
  surveys,
  i18n,
}: {
  user: ArenaUser
  surveys: { name: string; label?: string }[]
  i18n: ArenaI18n
}) => {
  const email = User.getEmail(user)
  try {
    const { msgKey, getMsgParams } = UserRegistrationExpiredEmail
    const msgParams = getMsgParams({ i18n, surveys, serverUrl: ProcessUtils.ENV.arenaPublicUrl })
    await Mailer.sendEmail({ to: email, msgKey, msgParams })
  } catch (error) {
    Logger.error(`error notifying user ${email} about the account deletion: ${String(error)}`)
  }
}

export const deleteExpiredInvitationsUsersAndSurveys = async (client: DbClient = db) => {
  // surveys must be deleted before their users: they are identified by the users' expired invitations
  const deletedSurveys = await _deleteUntouchedSurveysOfExpiredInvitationUsers(client)
  const deletedSurveyIds = deletedSurveys.map(({ surveyId }) => surveyId)

  Logger.debug('deleting users with expired invitations')
  const usersWithExpiredInvitation = await UserManager.fetchUsersWithExpiredInvitation(client)
  const deletedUsers = []
  const deletedUsersEmails = []
  if (usersWithExpiredInvitation.length > 0) {
    const usersWithExpiredInvitationEmails = usersWithExpiredInvitation.map(User.getEmail)
    const usersWithExpiredInvitationUuids = usersWithExpiredInvitation.map(User.getUuid)
    Logger.debug(`deleting users: ${usersWithExpiredInvitationEmails} ${usersWithExpiredInvitationUuids}`)
    const i18n = await i18nFactory.createI18nAsync()
    for (const user of usersWithExpiredInvitation) {
      const userUuid = User.getUuid(user)
      const userEmail = User.getEmail(user)
      try {
        await UserManager.deleteUser(userUuid, client) // NOSONAR
        deletedUsers.push(user)
        deletedUsersEmails.push(userEmail)
      } catch (error) {
        Logger.debug(`error deleting user ${userEmail} [${userUuid}]: ${String(error)}`)
        continue
      }
      const surveys = deletedSurveys.filter((survey) => survey.userUuid === userUuid)
      await _notifyUserRegistrationExpired({ user, surveys, i18n }) // NOSONAR
    }
    if (deletedUsersEmails.length > 0) {
      Logger.debug('deleting expired users access requests by expired invitations')
      await UserManager.deleteUserAccessRequestsByEmail({ emails: deletedUsersEmails }, client)
    }
  }
  Logger.debug('deleting expired users access requests')
  await UserManager.deleteExpiredUserAccessRequests(client)

  return { deletedUsers, deletedSurveyIds }
}

// ==== User prefs
export const { updateUserPrefs, updateUserPrefsAndFetchGroups } = UserManager

// ==== User Invite
export const { inviteUsers } = UserInviteService

// ==== WebSocket events
export const notifyActiveUsersAboutSurveyUpdate = async ({ surveyId }: { surveyId: number }) => {
  const activeUserUuidsUsingSurvey = await UserManager.fetchActiveUserUuidsWithPreferredSurveyId({ surveyId })
  for (const userUuid of activeUserUuidsUsingSurvey) {
    WebSocketServer.notifyUser(userUuid, WebSocketEvent.surveyUpdate, { surveyId })
  }
}
