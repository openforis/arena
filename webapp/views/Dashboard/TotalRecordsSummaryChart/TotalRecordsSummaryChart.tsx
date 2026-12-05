import { useMemo } from 'react'

import { convertDateFromISOToDisplay } from '@core/dateUtils'
import { TrendLineChart } from '@webapp/charts/TrendLineChart'
import { useI18n } from '@webapp/store/system'
import { NoRecordsAddedInSelectedPeriod } from '../NoRecordsAddedInSelectedPeriod'

type RecordsCountRow = { date?: string; count?: string | number }

type TotalRecordsSummaryChartProps = {
  counts: RecordsCountRow[]
}

/**
 * Line/area trend of records added over the selected period.
 *
 * @returns {React.ReactElement} The chart or empty state.
 */
const TotalRecordsSummaryChart = (props: TotalRecordsSummaryChartProps) => {
  const { counts } = props
  const i18n = useI18n()
  const seriesName = i18n.t('homeView:dashboard.kpi.records') as string

  const chartData = useMemo(
    () =>
      counts.map(({ date, count }) => ({
        date: convertDateFromISOToDisplay(date),
        count: Number(count),
      })),
    [counts]
  )

  if (chartData.length === 0) return <NoRecordsAddedInSelectedPeriod />

  return (
    <TrendLineChart
      allowDecimals={false}
      data={chartData}
      dataKey="count"
      labelDataKey="date"
      seriesName={seriesName}
    />
  )
}

export default TotalRecordsSummaryChart
