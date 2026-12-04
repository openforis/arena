import { useMemo } from 'react'
import Box from '@mui/material/Box'
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Tooltip, XAxis, YAxis } from 'recharts'

import { ChartWrapper } from '@webapp/charts/common'
import { useI18n } from '@webapp/store/system'
import { themeColors, withAlpha } from '@webapp/theme/tokens'

export type StatisticsTrendPoint = {
  // YYYY-MM-DD or YYYY-MM
  period: string
  value: number
}

type StatisticsTrendChartProps = {
  data: StatisticsTrendPoint[]
  seriesName: string
  type?: 'bar' | 'line'
  testId?: string
}

const HEIGHT = 220
const margin = { top: 8, right: 16, bottom: 0, left: 0 }
const axisProps = { stroke: themeColors.onSurfaceVariant, tickLine: false, fontSize: 12 } as const
const tooltipProps = {
  contentStyle: { background: themeColors.surface, borderColor: themeColors.outline, color: themeColors.onSurface },
  cursor: { fill: withAlpha(themeColors.primary, 0.08), stroke: themeColors.outline },
} as const

const isMonth = (period: string): boolean => period.length === 7

// days and months are UTC dates: formatted in UTC so that they don't move to the previous day
const formatPeriod = (period: string, language: string): string =>
  new Date(isMonth(period) ? `${period}-01` : period).toLocaleDateString(language, {
    timeZone: 'UTC',
    ...(isMonth(period) ? { month: 'short', year: 'numeric' } : { day: 'numeric', month: 'short' }),
  })

/**
 * Single series trend over days or months: bars (counts per period) or line (cumulative values).
 */
export const StatisticsTrendChart = (props: StatisticsTrendChartProps) => {
  const { data, seriesName, type = 'bar', testId } = props
  const i18n = useI18n()
  const { language } = i18n

  const chartData = useMemo(
    () => data.map(({ period, value }) => ({ label: formatPeriod(period, language), value })),
    [data, language]
  )

  const grid = <CartesianGrid stroke={themeColors.outline} strokeDasharray="4 4" vertical={false} />
  const xAxis = <XAxis dataKey="label" {...axisProps} minTickGap={8} />
  const yAxis = <YAxis allowDecimals={false} {...axisProps} axisLine={false} width={40} />
  const tooltip = <Tooltip {...tooltipProps} />

  return (
    <Box data-testid={testId} sx={{ width: '100%', height: HEIGHT }}>
      <ChartWrapper>
        {type === 'bar' ? (
          <BarChart data={chartData} margin={margin}>
            {grid}
            {xAxis}
            {yAxis}
            {tooltip}
            <Bar
              dataKey="value"
              name={seriesName}
              fill={themeColors.primary}
              radius={[4, 4, 0, 0]}
              maxBarSize={32}
              isAnimationActive={false}
            />
          </BarChart>
        ) : (
          <AreaChart data={chartData} margin={margin}>
            {grid}
            {xAxis}
            {yAxis}
            {tooltip}
            <Area
              type="monotone"
              dataKey="value"
              name={seriesName}
              stroke={themeColors.primary}
              strokeWidth={2}
              fill={withAlpha(themeColors.primary, 0.15)}
              dot={{ r: 3, fill: themeColors.primary, strokeWidth: 0 }}
              activeDot={{ r: 5 }}
              isAnimationActive={false}
            />
          </AreaChart>
        )}
      </ChartWrapper>
    </Box>
  )
}
