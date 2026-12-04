import { TextField as MuiTextField } from '@mui/material'
import type { ChangeEvent } from 'react'

export type NativeSelectOption = {
  value: string
  label: string
}

type NativeSelectProps = {
  className?: string
  disabled?: boolean
  label?: string
  onChange: (value: string) => void
  options: NativeSelectOption[]
  size?: 'small' | 'medium'
  testId?: string
  value: string
}

/**
 * Select using the native browser options list, with a label above it (labels and options already translated).
 */
export const NativeSelect = (props: NativeSelectProps) => {
  const { className, disabled, label, onChange, options, size = 'small', testId, value } = props
  return (
    <MuiTextField
      className={className}
      data-testid={testId}
      disabled={disabled}
      label={label}
      onChange={(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(event.target.value)}
      select
      size={size}
      slotProps={{ select: { native: true }, inputLabel: { shrink: true } }}
      value={value}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </MuiTextField>
  )
}
