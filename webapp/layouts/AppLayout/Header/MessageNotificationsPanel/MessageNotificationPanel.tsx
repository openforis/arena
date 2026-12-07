import './MessageNotificationPanel.scss'

import { Messages } from '@openforis/arena-core'

import * as MessageSeverity from '@core/message/messageSeverity'
import { Accordion, Markdown, PanelRight } from '@webapp/components'
import { AppIcon } from '@webapp/components/AppIcon'
import { messageSeverityIconNames } from '@webapp/components/MessageNotificationDialog'
import { useMessageNotifications } from '@webapp/store/ui'

type MessageNotificationPanelProps = {
  onClose: (...args: any[]) => any
}

export const MessageNotificationPanel = (props: MessageNotificationPanelProps) => {
  const { onClose } = props
  const messages = useMessageNotifications()

  return (
    <PanelRight header="common.notification_other" onClose={onClose}>
      <Accordion
        items={messages.map((message) => ({
          key: message.uuid,
          defaultExpanded: true,
          title: (
            <span className="message-notification__title">
              <AppIcon
                className={`message-notification__icon--${MessageSeverity.getSeverity(message)}`}
                name={messageSeverityIconNames[MessageSeverity.getSeverity(message)]}
              />
              {Messages.getSubject(message)}
            </span>
          ),
          content: (
            <div className="message-notification">
              <div className="message-notification__body">
                <Markdown openLinksInNewTab source={Messages.getBody(message)} />
              </div>
            </div>
          ),
        }))}
      />
    </PanelRight>
  )
}
