import ProgressBar from '@webapp/components/ProgressBar'
import { Box, Typography } from '@webapp/components/ui'
import { useI18n } from '@webapp/store/system'
import { useRecordPagesValidationProgress } from '@webapp/store/ui/record'

/**
 * Displays progress of pages without validation errors over all survey pages.
 * Aligns with sidebar red status icons (errors only).
 *
 * @returns Progress bar, or null when no record / no pages
 */
export const RecordCompletionBar = () => {
  const i18n = useI18n()
  const progress = useRecordPagesValidationProgress()

  if (!progress) return null

  const { percent, validCount, totalCount } = progress

  return (
    <Box sx={{ px: 1, pt: 1, pb: 0.5 }}>
      <ProgressBar indeterminate={false} progress={percent} showText={false} />
      <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
        {i18n.t('surveyForm:pagesValidationProgress', { valid: validCount, total: totalCount, percent })}
      </Typography>
    </Box>
  )
}
