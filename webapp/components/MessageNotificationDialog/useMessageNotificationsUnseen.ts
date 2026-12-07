import { useCallback, useMemo } from 'react'

import type { ArenaMessage } from '@openforis/arena-core'

import * as User from '@core/user/user'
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

  const unseenMessages = useMemo(() => {
    if (!user) return []
    const seenUuids = new Set(User.getPrefMessageNotificationsSeenUuids(user))
    return messages.filter((message) => !seenUuids.has(message.uuid))
  }, [messages, user])

  const markMessagesAsSeen = useCallback(
    (messagesSeen: ArenaMessage[]) => {
      // keep only the uuids of the messages still notified (expired ones are not returned anymore), so the pref doesn't grow forever
      const notifiedUuids = new Set(messages.map((message) => message.uuid))
      const seenUuidsPrev = User.getPrefMessageNotificationsSeenUuids(user).filter((uuid) => notifiedUuids.has(uuid))
      const seenUuids = [...new Set([...seenUuidsPrev, ...messagesSeen.map((message) => message.uuid)])]
      const userUpdated = User.assocPrefMessageNotificationsSeenUuids(seenUuids)(user)
      dispatch(UserActions.updateUserPrefs({ user: userUpdated }) as any)
    },
    [dispatch, messages, user]
  )

  return { unseenMessages, markMessagesAsSeen }
}
