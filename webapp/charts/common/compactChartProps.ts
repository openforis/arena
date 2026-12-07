import { themeColors, withAlpha } from '@webapp/theme/tokens'

// compact charts (e.g. trends in the system statistics): horizontal ticks, theme colors, no space for rotated labels

export const compactMargin = { top: 8, right: 16, bottom: 0, left: 0 }

export const compactAxisProps = { stroke: themeColors.onSurfaceVariant, tickLine: false, fontSize: 12 } as const

// ticks are skipped when they don't fit (e.g. many dates)
export const compactXAxisProps = { ...compactAxisProps, minTickGap: 8 } as const

export const compactYAxisProps = { ...compactAxisProps, axisLine: false, width: 40 } as const

export const compactGridProps = { stroke: themeColors.outline, strokeDasharray: '4 4', vertical: false } as const

export const compactTooltipProps = {
  contentStyle: { background: themeColors.surface, borderColor: themeColors.outline, color: themeColors.onSurface },
  cursor: { fill: withAlpha(themeColors.primary, 0.08), stroke: themeColors.outline },
} as const

export const compactLegendWrapperStyle = { color: themeColors.onSurface, fontSize: 12, paddingBottom: 8 } as const
