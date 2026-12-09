import { Area, AreaChart as ReChartsAreaChart, CartesianGrid, Legend, Tooltip, XAxis, YAxis } from 'recharts'

import { useRandomColors } from '@webapp/components/hooks/useRandomColors'
import { withAlpha } from '@webapp/theme/tokens'
import {
  ChartWrapper,
  compactGridProps,
  compactLegendWrapperStyle,
  compactMargin,
  compactTooltipProps,
  compactXAxisProps,
  compactYAxisProps,
  RotatedCustomAxisTick,
} from '../common'

const fillOpacity = '70'

const margin = {
  top: 0,
  right: 20,
  bottom: 60,
  left: 0,
}

type AreaChartProps = {
  allowDecimals?: boolean
  // small chart: horizontal ticks, theme colors, line with dots over a light area (see compactChartProps)
  compact?: boolean
  dataColors?: any[]
  data: any[]
  dataKeys: any[]
  // series names shown in the tooltip and legend (default: the data keys)
  dataNames?: string[]
  labelDataKey?: string
  showLegend?: boolean
  // compact only: series stacked on top of each other (in the non-compact chart they always are)
  stacked?: boolean
}

const CompactAreaChart = (props: AreaChartProps & { colors: string[] }) => {
  const {
    allowDecimals = true,
    colors,
    data,
    dataKeys,
    dataNames,
    labelDataKey = 'name',
    showLegend = false,
    stacked = false,
  } = props
  return (
    <ChartWrapper>
      <ReChartsAreaChart data={data} margin={compactMargin}>
        <CartesianGrid {...compactGridProps} />
        <XAxis dataKey={labelDataKey} {...compactXAxisProps} />
        <YAxis allowDecimals={allowDecimals} {...compactYAxisProps} />
        <Tooltip {...compactTooltipProps} />
        {showLegend && <Legend verticalAlign="top" wrapperStyle={compactLegendWrapperStyle} />}
        {dataKeys.map((dataKey, index) => {
          const color = colors[index]
          return (
            <Area
              key={dataKey}
              type="monotone"
              dataKey={dataKey}
              name={dataNames?.[index]}
              stackId={stacked ? '1' : undefined}
              stroke={color}
              strokeWidth={stacked ? 1 : 2}
              fill={withAlpha(color, stacked ? 0.6 : 0.15)}
              // stacked areas: dots would hide the thin layers
              dot={stacked ? false : { r: 3, fill: color, strokeWidth: 0 }}
              activeDot={{ r: stacked ? 3 : 5 }}
              isAnimationActive={false}
            />
          )
        })}
      </ReChartsAreaChart>
    </ChartWrapper>
  )
}

export const AreaChart = (props: AreaChartProps) => {
  const {
    allowDecimals = true,
    compact = false,
    dataColors,
    data,
    dataKeys,
    dataNames,
    labelDataKey = 'name',
    showLegend = false,
  } = props

  const randomColors = useRandomColors(dataKeys.length, { onlyDarkColors: true })
  const colors = dataColors ?? randomColors

  if (compact) return <CompactAreaChart {...props} colors={colors} />

  return (
    <ChartWrapper>
      <ReChartsAreaChart data={data} margin={margin}>
        <CartesianGrid strokeDasharray="3 3" />

        <XAxis dataKey={labelDataKey} tick={RotatedCustomAxisTick} />
        <YAxis allowDecimals={allowDecimals} />

        <Tooltip />

        {showLegend && <Legend verticalAlign="top" />}

        {dataKeys.map((dataKey, index) => {
          const color = `${colors[index]}${fillOpacity}`
          return (
            <Area
              key={dataKey}
              dataKey={dataKey}
              name={dataNames?.[index]}
              fill={color}
              stackId="1"
              stroke={color}
              type="monotone"
            />
          )
        })}
      </ReChartsAreaChart>
    </ChartWrapper>
  )
}
