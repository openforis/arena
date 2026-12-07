import { useCallback, useState } from 'react'

import { MessageNotificationDialog, useMessageNotificationsUnseen } from '@webapp/components/MessageNotificationDialog'
import { WhatsNewDialog } from '@webapp/components/WhatsNew'
import { useMessageNotificationsFetched } from '@webapp/store/ui'

/**
 * Dialogs shown automatically on app load, one at a time: unseen message notifications first, then "What's new".
 */
export const AppStartupDialogs = () => {
  const messageNotificationsFetched = useMessageNotificationsFetched()
  const { unseenMessages } = useMessageNotificationsUnseen()
  const [messageNotificationsClosed, setMessageNotificationsClosed] = useState(false)

  const onMessageNotificationsClose = useCallback(() => setMessageNotificationsClosed(true), [])

  // wait for the notifications: "What's new" must not be shown before (and then hidden by) them
  if (!messageNotificationsFetched) return null

  if (!messageNotificationsClosed && unseenMessages.length > 0) {
    return <MessageNotificationDialog onClose={onMessageNotificationsClose} />
  }
  return <WhatsNewDialog />
}
