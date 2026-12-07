import { useCallback, useMemo } from 'react'

import type { ArenaMessage } from '@openforis/arena-core'

import * as MessageNotificationsSeen from '@core/message/messageNotificationsSeen'
import { useAppDispatch } from '@webapp/store'
import { useMessageNotifications } from '@webapp/store/ui'
import { UserActions, useUser } from '@webapp/store/user'

/**
 * Returns the message notifications not dismissed yet by the current user and a function to dismiss them.
 */
export const useMessageNotificationsUnseen = () => {
  const dispatch = useAppDispatch()
  const user = useUser()
  const messages: ArenaMessage[] = useMessageNotifications()

  const unseenMessages = useMemo(
    () => (user ? MessageNotificationsSeen.getUnseenMessages({ user, messages }) : []),
    [messages, user]
  )

  const markMessagesAsSeen = useCallback(
    (messagesSeen: ArenaMessage[]) => {
      const userUpdated = MessageNotificationsSeen.assocMessagesSeen({ user, messages, messagesSeen })
      dispatch(UserActions.updateUserPrefs({ user: userUpdated }) as any)
    },
    [dispatch, messages, user]
  )

  return { unseenMessages, markMessagesAsSeen }
}
