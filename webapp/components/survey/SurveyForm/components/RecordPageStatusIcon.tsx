import { SvgIcon } from '@webapp/components/AppIcon'
import { TooltipBase } from '@webapp/components/ui'
import { useI18n } from '@webapp/store/system'
import { themeColors } from '@webapp/theme/tokens'

type Props = {
  hasErrors: boolean
  hasWarnings: boolean
  isComplete: boolean
}

/**
 * Renders a validation/completion status icon for a record page tree item.
 *
 * @param hasErrors - Whether the scoped page(s) have validation errors
 * @param hasWarnings - Whether the scoped page(s) have validation warnings
 * @param isComplete - Whether the scoped page(s) are fully complete
 * @returns Status icon element, or null when no status applies
 */
export const RecordPageStatusIcon = ({ hasErrors, hasWarnings, isComplete }: Props) => {
  const i18n = useI18n()

  if (hasErrors) {
    return (
      <TooltipBase title={i18n.t('common.error_other')}>
        <SvgIcon sx={{ fontSize: 16, color: themeColors.error, flexShrink: 0 }}>
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
        </SvgIcon>
      </TooltipBase>
    )
  }
  if (hasWarnings) {
    return (
      <TooltipBase title={i18n.t('common.warning_other')}>
        <SvgIcon sx={{ fontSize: 16, color: themeColors.warning, flexShrink: 0 }}>
          <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" />
        </SvgIcon>
      </TooltipBase>
    )
  }
  if (isComplete) {
    return (
      <TooltipBase title={i18n.t('surveyForm:pageComplete')}>
        <SvgIcon sx={{ fontSize: 16, color: themeColors.success, flexShrink: 0 }}>
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
        </SvgIcon>
      </TooltipBase>
    )
  }
  return null
}
