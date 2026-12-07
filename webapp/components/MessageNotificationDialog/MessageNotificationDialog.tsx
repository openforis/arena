import './MessageNotificationDialog.scss'

import { useCallback, useState } from 'react'

import * as MessageSeverity from '@core/message/messageSeverity'
import { Button } from '../buttons'
import { Checkbox } from '../form'
import { Modal, ModalBody, ModalFooter } from '../Modal'

import { MessageNotificationCarousel } from './MessageNotificationCarousel'
import { useMessageNotificationsUnseen } from './useMessageNotificationsUnseen'

// ignore clicks on the backdrop and Escape: critical messages must be closed explicitly
const ignoreDismiss = () => {}

type MessageNotificationDialogProps = {
  onClose: () => void
}

/**
 * Dialog showing the message notifications (in-app notifications) not dismissed yet by the current user.
 * If closed without checking "Don't show these again", it will be shown again on the next page load.
 */
export const MessageNotificationDialog = (props: MessageNotificationDialogProps) => {
  const { onClose: onCloseProp } = props

  const { unseenMessages, markMessagesAsSeen } = useMessageNotificationsUnseen()
  // keep the messages shown when opened: marking them as seen must not change the dialog content
  const [messages] = useState(unseenMessages)
  const [dontShowAgain, setDontShowAgain] = useState(false)

  const onClose = useCallback(() => {
    if (dontShowAgain) {
      markMessagesAsSeen(messages)
    }
    onCloseProp()
  }, [dontShowAgain, markMessagesAsSeen, messages, onCloseProp])

  if (messages.length === 0) return null

  const hasCriticalMessages = messages.some(
    (message) => MessageSeverity.getSeverity(message) === MessageSeverity.MessageSeverity.critical
  )

  return (
    <Modal
      className="modal--centered message-notification-dialog"
      onClose={onClose}
      onDismiss={hasCriticalMessages ? ignoreDismiss : undefined}
      showCloseButton
      title="messageView:notificationDialog.title"
      titleParams={{ count: messages.length }}
    >
      <ModalBody>
        <MessageNotificationCarousel messages={messages} />
      </ModalBody>
      <ModalFooter>
        <Checkbox
          checked={dontShowAgain}
          label="messageView:notificationDialog.dontShowAgain"
          onChange={setDontShowAgain}
        />
        <Button className="modal-footer__item" label="common.close" onClick={onClose} />
      </ModalFooter>
    </Modal>
  )
}
