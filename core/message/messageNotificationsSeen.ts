import type { ArenaMessage, ArenaUser } from '@openforis/arena-core'

import * as User from '@core/user/user'

/**
 * Returns the notified messages not dismissed yet by the user ("Don't show these again" in the notifications dialog).
 */
export const getUnseenMessages = ({
  user,
  messages,
}: {
  user: ArenaUser
  messages: ArenaMessage[]
}): ArenaMessage[] => {
  const seenUuids = new Set(User.getPrefMessageNotificationsSeenUuids(user))
  return messages.filter((message) => !seenUuids.has(message.uuid))
}

/**
 * Returns the user with the specified messages marked as seen.
 * The uuids of the messages not notified anymore (e.g. expired) are removed, so the pref doesn't grow forever.
 */
export const assocMessagesSeen = ({
  user,
  messages,
  messagesSeen,
}: {
  user: ArenaUser
  messages: ArenaMessage[]
  messagesSeen: ArenaMessage[]
}): ArenaUser => {
  const notifiedUuids = new Set(messages.map((message) => message.uuid))
  const seenUuidsPrev = User.getPrefMessageNotificationsSeenUuids(user).filter((uuid) => notifiedUuids.has(uuid))
  const seenUuids = [...new Set([...seenUuidsPrev, ...messagesSeen.map((message) => message.uuid)])]
  return User.assocPrefMessageNotificationsSeenUuids(seenUuids)(user) as ArenaUser
}
