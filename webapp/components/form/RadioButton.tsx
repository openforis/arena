import { FormControlLabel, Radio } from '@mui/material'

import { useI18n } from '@webapp/store/system'

type Props = {
  autoFocus?: boolean
  checked?: boolean
  label: string
  labelParams?: Record<string, unknown>
  value?: string
  disabled?: boolean
  onClick?: () => void
  size?: 'small' | 'medium'
  testId?: string
}

/**
 * Radio button with a label (an i18n key); used alone (controlled with `checked`) or as an item of `RadioButtonGroup`.
 */
export const RadioButton = (props: Props) => {
  const { autoFocus, checked, label, labelParams, value, disabled, onClick, size, testId } = props
  // a variable, not a literal: the input slot type has no data-* attributes
  const input = testId ? { 'data-testid': testId } : undefined

  const i18n = useI18n()

  return (
    <FormControlLabel
      className="radio-button-group-item"
      value={value}
      control={
        <Radio
          autoFocus={autoFocus}
          checked={checked}
          data-value={value}
          disabled={disabled}
          onClick={onClick}
          size={size}
          slotProps={{ input }}
        />
      }
      label={i18n.t(label, labelParams)}
    />
  )
}
