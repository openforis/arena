import { Messages } from '@openforis/arena-core'

import * as API from '@webapp/service/api'

export const MessageNotificationActionTypes = {
  SET_MESSAGES: 'ui/messageNotification/setMessages',
}

// the user is passed explicitly: on app init it is not in the store yet
const fetchMessagesNotifiedToUser =
  ({ i18n, user }) =>
  async (dispatch) => {
    let messagesWithReplacedVariables = []
    try {
      const messages = await API.fetchNotifiedMessages()
      messagesWithReplacedVariables = messages.map(Messages.replaceBodyTemplateVariables({ user, i18n }))
    } finally {
      // set as fetched even on error: the dialogs waiting for the notifications must not wait forever
      dispatch({ type: MessageNotificationActionTypes.SET_MESSAGES, messages: messagesWithReplacedVariables })
    }
  }

export const MessageNotificationActions = {
  fetchMessagesNotifiedToUser,
}
