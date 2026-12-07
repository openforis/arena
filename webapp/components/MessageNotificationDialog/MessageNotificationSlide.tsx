import type { ArenaMessage } from '@openforis/arena-core'
import { Messages } from '@openforis/arena-core'

import * as DateUtils from '@core/dateUtils'
import * as MessageSeverity from '@core/message/messageSeverity'
import { useI18nT } from '@webapp/store/system'
import { AppIcon } from '../AppIcon'
import Markdown from '../Markdown'

import { messageSeverityIconNames } from './messageSeverityIcons'

type MessageNotificationSlideProps = {
  message: ArenaMessage
}

export const MessageNotificationSlide = (props: MessageNotificationSlideProps) => {
  const { message } = props

  const t = useI18nT()
  const severity = MessageSeverity.getSeverity(message)

  return (
    <article className={`message-notification-slide message-notification-slide--${severity}`}>
      <header className="message-notification-slide__header">
        <AppIcon
          className="message-notification-slide__icon"
          name={messageSeverityIconNames[severity]}
          size={28}
          title={t(`messageView:severity.${severity}`)}
        />
        <span className="message-notification-slide__subject">{Messages.getSubject(message)}</span>
      </header>
      <Markdown
        className="message-notification-slide__body"
        openLinksInNewTab
        source={Messages.getBody(message) ?? ''}
      />
      <span className="message-notification-slide__date">
        {DateUtils.formatDateTimeDisplay(Messages.getDateModified(message))}
      </span>
    </article>
  )
}
