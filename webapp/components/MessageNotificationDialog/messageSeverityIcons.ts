import { MessageSeverity } from '@core/message/messageSeverity'
import type { IconName } from '../AppIcon'

export const messageSeverityIconNames: Record<MessageSeverity, IconName> = {
  [MessageSeverity.info]: 'info',
  [MessageSeverity.warning]: 'warning',
  [MessageSeverity.critical]: 'error',
}
