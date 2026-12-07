import { MessageSeverity } from '@openforis/arena-core'

import type { IconName } from '../AppIcon'

export const messageSeverityIconNames: Record<MessageSeverity, IconName> = {
  [MessageSeverity.Info]: 'info',
  [MessageSeverity.Warning]: 'warning',
  [MessageSeverity.Critical]: 'error',
}
