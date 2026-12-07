import './WhatsNew.scss'

import { MessageNotificationCarousel } from '@webapp/components/MessageNotificationDialog'
import { useI18nT } from '@webapp/store/system'
import { useMessageNotifications } from '@webapp/store/ui'

export const MessageNotifications = () => {
  const t = useI18nT()
  const messages = useMessageNotifications()

  return (
    <div className="whats-new-view">
      <h3>{t('appModules.messageNotifications')}</h3>
      {messages.length === 0 ? (
        <div>{t('messageView:notificationDialog.noNotifications')}</div>
      ) : (
        <MessageNotificationCarousel messages={messages} />
      )}
    </div>
  )
}
