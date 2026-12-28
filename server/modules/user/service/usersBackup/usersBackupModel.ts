import type { ArenaUuid } from '@openforis/arena-core'

export const UsersBackupFile = {
  info: 'info.json',
  users: 'users.json',
  profilePicture: ({ userUuid }: { userUuid: ArenaUuid }) => `profilePictures/${userUuid}`,
}

// identifies the content of the zip file
export const usersBackupType = 'arenaUsersBackup'

export const usersBackupFormatVersion = 1

// action to perform on a single user when restoring a backup
export enum UsersBackupUserAction {
  // new users only
  insert = 'insert',
  skip = 'skip',
  // existing users only: add the survey roles and user groups in the backup
  // (a different role in the same survey is replaced)
  updateRoles = 'updateRoles',
  // existing users only: like updateRoles, but user details (name, password, status, title, picture) are updated too
  updateAll = 'updateAll',
}

export type UsersBackupAuthGroup = {
  name: string
  surveyName?: string | null
  props?: Record<string, any> | null
}

export type UsersBackupUserGroup = {
  name: string
  surveyName: string
}

export type UsersBackupUser = {
  uuid: ArenaUuid
  email: string
  name?: string | null
  status: string
  props: Record<string, any>
  password?: string | null
  hasProfilePicture: boolean
  authGroups: UsersBackupAuthGroup[]
  userGroups: UsersBackupUserGroup[]
}

export type UsersBackupInfo = {
  type: string
  formatVersion: number
  appVersion?: string
  // address of the server that generated the backup (e.g. dev, qa or prod)
  serverUrl?: string
  dateExported: string
  // email identifies the user across servers (uuids can differ)
  exportedByUserEmail: string
  exportedByUserUuid: ArenaUuid
  includePasswords: boolean
  usersCount: number
}

export type UsersBackupPreviewRoles = {
  // global roles (e.g. systemAdmin, surveyManager)
  mainRoles: string[]
  surveyRoles: { surveyName: string; role: string; surveyExists?: boolean }[]
  userGroups: { surveyName: string; name: string; groupExists?: boolean }[]
}

export type UsersBackupPreviewUser = {
  email: string
  name?: string | null
  existing: boolean
  // true if the backup contains the user password
  hasPassword: boolean
  // roles in the backup (surveyExists/groupExists tell if they can be restored in this server)
  backup: UsersBackupPreviewRoles
  // roles already defined in this server (only for existing users)
  current: UsersBackupPreviewRoles | null
}

export type UsersBackupPreview = {
  tempFileName: string
  info: Pick<UsersBackupInfo, 'serverUrl' | 'dateExported' | 'exportedByUserEmail' | 'includePasswords'>
  users: UsersBackupPreviewUser[]
}

export type UsersBackupImportSummary = {
  usersTotal: number
  usersInserted: number
  usersUpdated: number
  usersSkipped: number
  authGroupsAdded: number
  userGroupsAdded: number
  surveysNotFound: string[]
  userGroupsNotFound: string[]
}
