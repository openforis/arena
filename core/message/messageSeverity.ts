import type { ArenaMessage } from '@openforis/arena-core'

// TODO: move to @openforis/arena-core (MessagePropsKey.severity, MessageSeverity, Messages.getSeverity/assocSeverity)
export const messageSeverityPropKey = 'severity'

export enum MessageSeverity {
  info = 'info',
  warning = 'warning',
  critical = 'critical',
}

export const messageSeverities: MessageSeverity[] = [
  MessageSeverity.info,
  MessageSeverity.warning,
  MessageSeverity.critical,
]

/**
 * Returns the severity of the message (info when not set, e.g. messages created before it was introduced).
 */
export const getSeverity = (message: ArenaMessage): MessageSeverity => {
  const severity = (message?.props as Record<string, unknown> | undefined)?.[messageSeverityPropKey]
  return messageSeverities.includes(severity as MessageSeverity) ? (severity as MessageSeverity) : MessageSeverity.info
}

/**
 * Sets the severity of the message.
 */
export const assocSeverity =
  (severity: MessageSeverity) =>
  (message: ArenaMessage): ArenaMessage => ({
    ...message,
    props: { ...message.props, [messageSeverityPropKey]: severity } as ArenaMessage['props'],
  })
