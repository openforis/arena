import { useMemo } from 'react'

import { AreaChart } from '@webapp/charts/AreaChart'
import { BarChart } from '@webapp/charts/BarChart'
import { useI18n } from '@webapp/store/system'
import { themeColors } from '@webapp/theme/tokens'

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

const isMonth = (period: string): boolean => period.length === 7

// days and months are UTC dates: formatted in UTC so that they don't move to the previous day
const formatPeriod = (period: string, language: string): string =>
  new Date(isMonth(period) ? `${period}-01` : period).toLocaleDateString(language, {
    timeZone: 'UTC',
    ...(isMonth(period) ? { month: 'short', year: 'numeric' } : { day: 'numeric', month: 'short' }),
  })

const dataKeys = ['value']
const dataColors = [themeColors.primary]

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

  const ChartComponent = type === 'bar' ? BarChart : AreaChart

  return (
    <div className="system-statistics__chart" data-testid={testId} style={{ height: HEIGHT }}>
      <ChartComponent
        allowDecimals={false}
        compact
        data={chartData}
        dataColors={dataColors}
        dataKeys={dataKeys}
        dataNames={[seriesName]}
        labelDataKey="label"
      />
    </div>
  )
}
