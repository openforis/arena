import { Fragment, useMemo, useState } from 'react'
import classNames from 'classnames'

import { ButtonIconExpandToggle } from '@webapp/components'
import { AppIcon } from '@webapp/components/AppIcon'
import { ButtonGroup, Checkbox, TextInput } from '@webapp/components/form'
import {
  Collapse,
  TableBase,
  TableBaseBody,
  TableBaseCell,
  TableBaseContainer,
  TableBaseHead,
  TableBaseRow,
} from '@webapp/components/ui'
import { useI18n } from '@webapp/store/system'

export const UserAction = {
  insert: 'insert',
  skip: 'skip',
  updateRoles: 'updateRoles',
  updateAll: 'updateAll',
}
export const newUserActions = [UserAction.insert, UserAction.skip]
export const existingUserActions = [UserAction.skip, UserAction.updateRoles, UserAction.updateAll]

type PreviewRoles = {
  mainRoles: string[]
  surveyRoles: { surveyName: string; role: string; surveyExists?: boolean }[]
  userGroups: { surveyName: string; name: string; groupExists?: boolean }[]
}

export type ImportPreviewUser = {
  email: string
  name?: string | null
  existing: boolean
  hasPassword: boolean
  backup: PreviewRoles
  current: PreviewRoles | null
}

export const UserActionButtonGroup = ({
  actions,
  onChange,
  selectedAction,
  short = false,
}: {
  actions: string[]
  onChange: (action: string) => void
  selectedAction: string | null
  short?: boolean
}) => (
  <ButtonGroup
    items={actions.map((action) => ({
      key: action,
      label: `usersView:usersBackup.${short ? 'userActionShort' : 'userAction'}.${action}`,
      title: `usersView:usersBackup.userAction.${action}`,
    }))}
    // ButtonGroup (JS) passes the selected item key to onChange, but its inferred type has no params
    onChange={onChange as () => void}
    selectedItemKey={selectedAction}
  />
)

const useRoleLabel = () => {
  const i18n = useI18n()
  return (role: string | undefined) => (role ? i18n.t(`auth:authGroups.${role}.label`) : '-')
}

const systemAdminRole = 'systemAdmin'

// the backup password can be restored only when user details are written
export const isPasswordRestorable = (user: ImportPreviewUser, action: string) =>
  user.hasPassword && (action === UserAction.insert || action === UserAction.updateAll)

// survey roles in the backup compared with the ones already defined in this server
const UserRolesDetails = ({ user }: { user: ImportPreviewUser }) => {
  const i18n = useI18n()
  const roleLabel = useRoleLabel()
  const { backup, current, existing } = user

  const surveyNames = [
    ...new Set([...backup.surveyRoles, ...(current?.surveyRoles ?? [])].map((item) => item.surveyName)),
  ].sort((a, b) => a.localeCompare(b))

  const userGroupKeys = [
    ...new Set([...backup.userGroups, ...(current?.userGroups ?? [])].map((g) => `${g.surveyName} / ${g.name}`)),
  ].sort((a, b) => a.localeCompare(b))
  const hasUserGroup = (key: string, groups: PreviewRoles['userGroups'] = []) =>
    groups.find((g) => `${g.surveyName} / ${g.name}` === key)

  const notFoundLabel = (
    <span className="users-backup-roles-details__not-found">
      {i18n.t('usersView:usersBackup.details.notFoundInThisServer')}
    </span>
  )

  return (
    <div className="users-backup-roles-details">
      <TableBase size="small">
        <TableBaseHead>
          <TableBaseRow>
            <TableBaseCell>{i18n.t('usersView:usersBackup.details.survey')}</TableBaseCell>
            <TableBaseCell>{i18n.t('usersView:usersBackup.details.roleInBackup')}</TableBaseCell>
            {existing && <TableBaseCell>{i18n.t('usersView:usersBackup.details.currentRole')}</TableBaseCell>}
          </TableBaseRow>
        </TableBaseHead>
        <TableBaseBody>
          {surveyNames.map((surveyName) => {
            const backupRole = backup.surveyRoles.find((item) => item.surveyName === surveyName)
            const currentRole = current?.surveyRoles.find((item) => item.surveyName === surveyName)
            return (
              <TableBaseRow key={surveyName}>
                <TableBaseCell>{surveyName}</TableBaseCell>
                <TableBaseCell>
                  {roleLabel(backupRole?.role)} {backupRole?.surveyExists === false && notFoundLabel}
                </TableBaseCell>
                {existing && <TableBaseCell>{roleLabel(currentRole?.role)}</TableBaseCell>}
              </TableBaseRow>
            )
          })}
        </TableBaseBody>
      </TableBase>
      {userGroupKeys.length > 0 && (
        <TableBase size="small">
          <TableBaseHead>
            <TableBaseRow>
              <TableBaseCell>{i18n.t('usersView:usersBackup.details.userGroup')}</TableBaseCell>
              <TableBaseCell>{i18n.t('usersView:usersBackup.details.inBackup')}</TableBaseCell>
              {existing && <TableBaseCell>{i18n.t('usersView:usersBackup.details.currentMember')}</TableBaseCell>}
            </TableBaseRow>
          </TableBaseHead>
          <TableBaseBody>
            {userGroupKeys.map((key) => {
              const backupGroup = hasUserGroup(key, backup.userGroups)
              return (
                <TableBaseRow key={key}>
                  <TableBaseCell>{key}</TableBaseCell>
                  <TableBaseCell>
                    {i18n.t(backupGroup ? 'common.yes' : 'common.no')}{' '}
                    {backupGroup?.groupExists === false && notFoundLabel}
                  </TableBaseCell>
                  {existing && (
                    <TableBaseCell>
                      {i18n.t(hasUserGroup(key, current?.userGroups) ? 'common.yes' : 'common.no')}
                    </TableBaseCell>
                  )}
                </TableBaseRow>
              )
            })}
          </TableBaseBody>
        </TableBase>
      )}
    </div>
  )
}

const UserRow = ({
  user,
  action,
  onActionChange,
  restorePassword,
  onRestorePasswordChange,
}: {
  user: ImportPreviewUser
  action: string
  onActionChange: (action: string) => void
  restorePassword: boolean
  onRestorePasswordChange: (value: boolean) => void
}) => {
  const i18n = useI18n()
  const [expanded, setExpanded] = useState(false)
  const { email, name, existing, backup, current } = user
  // system admin in this server (existing users) or in the backup (new users)
  const isSystemAdmin = (existing ? current : backup).mainRoles.includes(systemAdminRole)
  // system admins have no survey roles: nothing to show in the expanded row
  const expandable = ![...backup.mainRoles, ...(current?.mainRoles ?? [])].includes(systemAdminRole)
  const passwordRestorable = isPasswordRestorable(user, action)

  return (
    <>
      <TableBaseRow className={classNames({ expanded })} hover>
        <TableBaseCell padding="checkbox">
          {expandable && <ButtonIconExpandToggle expanded={expanded} onClick={() => setExpanded(!expanded)} />}
        </TableBaseCell>
        <TableBaseCell className="users-backup-import-users-table__email-cell" title={email}>
          {email}
        </TableBaseCell>
        <TableBaseCell>{name}</TableBaseCell>
        <TableBaseCell align="center">{isSystemAdmin && <AppIcon name="check" size={16} />}</TableBaseCell>
        <TableBaseCell>
          <span
            className={classNames('users-backup-user-status', {
              'users-backup-user-status--new': !existing,
            })}
          >
            {i18n.t(existing ? 'usersView:usersBackup.userExisting' : 'usersView:usersBackup.userNew')}
          </span>
        </TableBaseCell>
        <TableBaseCell className="users-backup-import-users-table__action-cell">
          <UserActionButtonGroup
            actions={existing ? existingUserActions : newUserActions}
            onChange={onActionChange}
            selectedAction={action}
            short
          />
        </TableBaseCell>
        <TableBaseCell align="center">
          {passwordRestorable && <Checkbox checked={restorePassword} onChange={onRestorePasswordChange} />}
        </TableBaseCell>
      </TableBaseRow>
      <TableBaseRow className="users-backup-import-users-table__details-row">
        <TableBaseCell colSpan={7}>
          <Collapse in={expanded} timeout="auto" unmountOnExit>
            <UserRolesDetails user={user} />
          </Collapse>
        </TableBaseCell>
      </TableBaseRow>
    </>
  )
}

export const UsersBackupImportUsersTable = ({
  users,
  actionsByEmail,
  onActionChange,
  restorePasswordByEmail,
  onRestorePasswordChange,
}: {
  users: ImportPreviewUser[]
  actionsByEmail: Record<string, string>
  onActionChange: (user: ImportPreviewUser) => (action: string) => void
  restorePasswordByEmail: Record<string, boolean>
  onRestorePasswordChange: (users: ImportPreviewUser[]) => (value: boolean) => void
}) => {
  const i18n = useI18n()
  const [search, setSearch] = useState('')

  // header checkbox: (de)selects all the users whose password can be restored
  const passwordRestorableUsers = users.filter((user) => isPasswordRestorable(user, actionsByEmail[user.email]))
  const restorePasswordCount = passwordRestorableUsers.filter((user) => restorePasswordByEmail[user.email]).length
  const allPasswordsRestored =
    passwordRestorableUsers.length > 0 && restorePasswordCount === passwordRestorableUsers.length

  const usersFiltered = useMemo(() => {
    const searchLower = search.trim().toLowerCase()
    if (!searchLower) return users
    return users.filter(
      ({ email, name }) => email.toLowerCase().includes(searchLower) || name?.toLowerCase().includes(searchLower)
    )
  }, [search, users])

  return (
    <div className="users-backup-import-users-table">
      <TextInput
        className="users-backup-import-users-table__search"
        placeholder="usersView:filterPlaceholder"
        value={search}
        onChange={setSearch}
      />
      <TableBaseContainer className="users-backup-import-users-table__container">
        <TableBase size="small" stickyHeader>
          <TableBaseHead>
            <TableBaseRow>
              <TableBaseCell padding="checkbox" />
              <TableBaseCell>{i18n.t('common.email')}</TableBaseCell>
              <TableBaseCell>{i18n.t('common.name')}</TableBaseCell>
              <TableBaseCell align="center">{i18n.t('usersView:usersBackup.sysAdmin')}</TableBaseCell>
              <TableBaseCell>{i18n.t('usersView:usersBackup.userStatus')}</TableBaseCell>
              <TableBaseCell>{i18n.t('usersView:usersBackup.userActionHeader')}</TableBaseCell>
              <TableBaseCell align="center" title={i18n.t('usersView:usersBackup.restorePasswordInfo')}>
                <div className="users-backup-import-users-table__password-header">
                  {i18n.t('usersView:usersBackup.restorePassword')}
                  {passwordRestorableUsers.length > 0 && (
                    <Checkbox
                      checked={allPasswordsRestored}
                      indeterminate={restorePasswordCount > 0 && !allPasswordsRestored}
                      onChange={onRestorePasswordChange(passwordRestorableUsers)}
                    />
                  )}
                </div>
              </TableBaseCell>
            </TableBaseRow>
          </TableBaseHead>
          <TableBaseBody>
            {usersFiltered.map((user) => (
              <Fragment key={user.email}>
                <UserRow
                  user={user}
                  action={actionsByEmail[user.email]}
                  onActionChange={onActionChange(user)}
                  restorePassword={Boolean(restorePasswordByEmail[user.email])}
                  onRestorePasswordChange={onRestorePasswordChange([user])}
                />
              </Fragment>
            ))}
          </TableBaseBody>
        </TableBase>
      </TableBaseContainer>
    </div>
  )
}
