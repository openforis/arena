import { Area, CartesianGrid, ComposedChart, Line, Tooltip, XAxis, YAxis } from 'recharts'

import { themeColors, withAlpha } from '@webapp/theme/tokens'
import { ChartWrapper, RotatedCustomAxisTick } from '../common'

const margin = {
  top: 8,
  right: 20,
  bottom: 60,
  left: 0,
}

const GRID_STROKE = themeColors.outline
const AXIS_STROKE = themeColors.onPrimaryContainer

type TrendLineChartProps = {
  allowDecimals?: boolean
  // line color; the area below it uses the same color, lighter
  color?: string
  data: any[]
  dataKey: string
  labelDataKey?: string
  // series name shown in the tooltip
  seriesName?: string
}

/**
 * Single series trend: a line with dots over a light area, with rotated labels (e.g. dates) on the x axis.
 */
export const TrendLineChart = (props: TrendLineChartProps) => {
  const { allowDecimals = true, color = themeColors.primary, data, dataKey, labelDataKey = 'name', seriesName } = props

  return (
    <ChartWrapper>
      {/* ComposedChart: LineChart does not render Area */}
      <ComposedChart data={data} margin={margin}>
        <CartesianGrid stroke={GRID_STROKE} strokeDasharray="4 4" vertical={false} />
        <XAxis dataKey={labelDataKey} tick={RotatedCustomAxisTick} stroke={AXIS_STROKE} tickLine={false} />
        <YAxis allowDecimals={allowDecimals} stroke={AXIS_STROKE} tickLine={false} axisLine={false} />
        <Tooltip />
        <Area
          type="monotone"
          dataKey={dataKey}
          name={seriesName}
          stroke="none"
          fill={withAlpha(color, 0.2)}
          fillOpacity={1}
          tooltipType="none"
          activeDot={false}
          isAnimationActive={false}
        />
        <Line
          type="monotone"
          dataKey={dataKey}
          name={seriesName}
          stroke={color}
          strokeWidth={2}
          isAnimationActive={false}
          dot={{ r: 3, fill: color, strokeWidth: 0 }}
          activeDot={{ r: 5 }}
        />
      </ComposedChart>
    </ChartWrapper>
  )
}
