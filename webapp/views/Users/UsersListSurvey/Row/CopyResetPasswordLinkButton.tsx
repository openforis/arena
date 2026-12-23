import { useCallback } from 'react'

import type { ArenaUuid } from '@openforis/arena-core'

import { Button } from '@webapp/components'
import * as API from '@webapp/service/api'
import { useAppDispatch } from '@webapp/store'
import { useSurveyId } from '@webapp/store/survey'
import { DialogConfirmActions, NotificationActions } from '@webapp/store/ui'
import { copyToClipboard } from '@webapp/utils/domUtils'

const messageTypes = {
  passwordReset: 'passwordReset',
  invitation: 'invitation',
} as const

type MessageType = (typeof messageTypes)[keyof typeof messageTypes]

type CopyPasswordResetLinkButtonProps = {
  email: string
  userUuid: ArenaUuid
  messageType?: MessageType
}

const notificationKeyByMessageType = {
  [messageTypes.passwordReset]: 'usersView:passwordResetLinkCopiedToClipboard',
  [messageTypes.invitation]: 'usersView:invitationLinkCopiedToClipboard',
}

const confirmMessageKeyByMessageType = {
  [messageTypes.passwordReset]: 'usersView:copyPasswordResetLinkConfirmMessage',
  [messageTypes.invitation]: 'usersView:copyInvitationLinkConfirmMessage',
}

const titleKeyByMessageType = {
  [messageTypes.passwordReset]: 'usersView:copyPasswordResetLink',
  [messageTypes.invitation]: 'usersView:copyInvitationLink',
}

export const CopyPasswordResetLinkButton = (props: CopyPasswordResetLinkButtonProps) => {
  const { email, userUuid, messageType = messageTypes.passwordReset } = props

  const surveyId = useSurveyId()
  const dispatch = useAppDispatch()

  const doCopyLinkToClipboard = useCallback(async () => {
    const url =
      messageType === messageTypes.invitation
        ? await API.fetchSurveyUserResetPasswordUrl({ userUuid, surveyId })
        : await API.fetchUserResetPasswordUrl({ userUuid })
    if (await copyToClipboard(url)) {
      dispatch(NotificationActions.notifyInfo({ key: notificationKeyByMessageType[messageType] }))
    }
  }, [dispatch, messageType, surveyId, userUuid])

  const handleCopyInvitationLink = useCallback(
    (e) => {
      e.stopPropagation()
      dispatch(
        DialogConfirmActions.showDialogConfirm({
          key: confirmMessageKeyByMessageType[messageType],
          headerText: titleKeyByMessageType[messageType],
          okButtonLabel: 'common.copy',
          params: { email },
          onOk: doCopyLinkToClipboard,
        })
      )
    },
    [dispatch, doCopyLinkToClipboard, email, messageType]
  )

  return (
    <Button
      className="icon-invitation-link"
      iconName="link"
      iconSize={14}
      label={titleKeyByMessageType[messageType]}
      onClick={handleCopyInvitationLink}
      showLabel={false}
      variant="text"
    />
  )
}
