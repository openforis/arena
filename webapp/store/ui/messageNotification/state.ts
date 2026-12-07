const stateKey = 'messageNotification'

const getMessageNotificationState = (state) => state.ui[stateKey]

const getMessages = (state) => {
  const messageNotificationState = getMessageNotificationState(state)
  return messageNotificationState.messages
}

const isFetched = (state): boolean => getMessageNotificationState(state).fetched

export const MessageNotificationState = {
  stateKey,
  getMessages,
  isFetched,
}
