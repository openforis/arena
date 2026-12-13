import { useMemo } from 'react'

import * as DateUtils from '@core/dateUtils'
import * as User from '@core/user/user'
import { ButtonIconEdit } from '@webapp/components'
import { AppIcon } from '@webapp/components/AppIcon'
import { LabelWithTooltip } from '@webapp/components/form/LabelWithTooltip'
import ProfilePicture from '@webapp/components/ProfilePicture'
import { TableSelectionColumn } from '@webapp/components/Table/TableSelectionColumn'
import { useI18n } from '@webapp/store/system'
import { CopyPasswordResetLinkButton } from '../UsersListSurvey/Row/CopyResetPasswordLinkButton'

export const useUsersListColumns = ({ isRowOpenable, onRowOpen, selectable = false }) => {
  const i18n = useI18n()

  return useMemo(
    () => [
      ...(selectable ? [TableSelectionColumn()] : []),
      {
        key: 'profile-picture',
        width: '40px',
        renderItem: ({ item }) => (
          <ProfilePicture userUuid={User.getUuid(item)} hasProfilePicture={User.hasProfilePicture(item)} thumbnail />
        ),
      },
      {
        key: 'email',
        header: 'common.email',
        renderItem: ({ item }) => <LabelWithTooltip label={User.getEmail(item)} />,
        sortable: true,
      },
      {
        key: 'name',
        header: 'common.name',
        renderItem: ({ item }) => <LabelWithTooltip label={User.getName(item)} />,
        sortable: true,
      },
      {
        key: 'status',
        header: 'usersView:registered',
        width: '7rem',
        renderItem: ({ item }) =>
          User.hasAccepted(item) && <AppIcon name="check" title={i18n.t('usersView:registrationCompleted')} />,
        sortable: true,
      },
      {
        key: 'is-system-admin',
        header: 'auth:authGroups.systemAdmin.label',
        width: '12rem',
        renderItem: ({ item }) => User.isSystemAdmin(item) && <AppIcon name="check" />,
      },
      {
        key: 'is-survey-manager',
        header: 'auth:authGroups.surveyManager.label',
        width: '11rem',
        renderItem: ({ item }) => User.isSurveyManager(item) && <AppIcon name="check" />,
      },
      {
        key: 'last_login_time',
        header: 'usersView:lastLogin',
        width: '12rem',
        renderItem: ({ item }) => {
          const lastLoginTime = User.getLastLoginTime(item)
          if (lastLoginTime) {
            return DateUtils.convertDateTimeFromISOToDisplay(lastLoginTime)
          } else if (User.hasAccepted(item)) {
            return i18n.t('usersView:moreThan30DaysAgo')
          }
        },
        sortable: true,
      },
      {
        key: 'access_request_date_created',
        header: 'usersView:accessRequestDate',
        hidden: true,
        width: '12rem',
        renderItem: ({ item }) => {
          const date = User.getAccessRequestDate(item)
          return date ? DateUtils.convertDateTimeFromISOToDisplay(date) : null
        },
      },
      {
        key: User.keys.surveysCountDraft,
        header: 'usersView:surveysDraft',
        hidden: true,
        renderItem: ({ item }) => User.getSurveysCountDraft(item),
        width: '10rem',
      },
      {
        key: User.keys.surveysCountPublished,
        header: 'usersView:surveysPublished',
        hidden: true,
        renderItem: ({ item }) => User.getSurveysCountPublished(item),
        width: '12rem',
      },
      {
        key: User.keys.resetPasswordUuid,
        header: 'usersView:passwordResetLink',
        hidden: true,
        renderItem: ({ item }) =>
          User.getResetPasswordUuid(item) ? (
            <CopyPasswordResetLinkButton email={User.getEmail(item)} userUuid={User.getUuid(item)} />
          ) : null,
        width: '10rem',
      },
      {
        key: 'user-edit',
        width: '40px',
        renderItem: ({ item }) => <ButtonIconEdit disabled={!isRowOpenable(item)} onClick={() => onRowOpen(item)} />,
      },
    ],
    [i18n, isRowOpenable, onRowOpen, selectable]
  )
}
