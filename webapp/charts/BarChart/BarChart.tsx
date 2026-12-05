import { useCallback } from 'react'
import {
  Bar,
  BarChart as ReChartsBarChart,
  CartesianGrid as ReChartsCartesianGrid,
  Legend,
  Rectangle,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

import { Colors } from '@webapp/utils/colors'
import {
  CartesianGrid,
  ChartWrapper,
  compactGridProps,
  compactMargin,
  compactTooltipProps,
  compactXAxisProps,
  compactYAxisProps,
  RotatedCustomAxisTick,
} from '../common'

const layouts = {
  horizontal: 'horizontal',
  vertical: 'vertical',
}

const defaultBarFill = '#3885ca'
const activeBarStroke = '#3885ca'
const maxBarSize = 30
const compactMaxBarSize = 32
const compactBarRadius: [number, number, number, number] = [4, 4, 0, 0]
const tickMaxChars = 20
const verticalLayoutYAxisWidth = 150

const margin = {
  top: 0,
  right: 0,
  bottom: 60,
  left: 0,
}

type BarChartProps = {
  allowDecimals?: boolean
  // small horizontal chart: horizontal ticks, theme colors, rounded bars (see compactChartProps)
  compact?: boolean
  data: any[]
  dataColors?: any[]
  dataKeys: any[]
  // series names shown in the tooltip and legend (default: the data keys)
  dataNames?: string[]
  labelDataKey?: string
  layout?: 'horizontal' | 'vertical'
  showLegend?: boolean
}

const CompactBarChart = (props: BarChartProps) => {
  const { allowDecimals = true, data, dataColors = [], dataKeys, dataNames, labelDataKey = 'name' } = props
  return (
    <ChartWrapper>
      <ReChartsBarChart data={data} margin={compactMargin}>
        <ReChartsCartesianGrid {...compactGridProps} />
        <XAxis dataKey={labelDataKey} {...compactXAxisProps} />
        <YAxis allowDecimals={allowDecimals} {...compactYAxisProps} />
        <Tooltip {...compactTooltipProps} />
        {dataKeys.map((dataKey, index) => (
          <Bar
            key={dataKey}
            dataKey={dataKey}
            name={dataNames?.[index]}
            fill={dataColors[index] ?? defaultBarFill}
            maxBarSize={compactMaxBarSize}
            radius={compactBarRadius}
            isAnimationActive={false}
          />
        ))}
      </ReChartsBarChart>
    </ChartWrapper>
  )
}

export const BarChart = (props: BarChartProps) => {
  const {
    allowDecimals = true,
    compact = false,
    data,
    dataColors = [],
    dataKeys,
    dataNames,
    labelDataKey = 'name',
    layout = 'horizontal',
    showLegend = true,
  } = props

  const tickFormatter = useCallback((value) => {
    if (value.length < tickMaxChars) return value
    const truncatedValue = value.substring(0, tickMaxChars)
    return `${truncatedValue}...`
  }, [])

  if (compact) return <CompactBarChart {...props} />

  return (
    <ChartWrapper>
      <ReChartsBarChart data={data} layout={layout} margin={layout === layouts.horizontal ? margin : undefined}>
        <CartesianGrid />
        {layout === layouts.horizontal && (
          <>
            <XAxis dataKey={labelDataKey} tick={RotatedCustomAxisTick} />
            <YAxis allowDecimals={allowDecimals} />
          </>
        )}
        {layout === layouts.vertical && (
          <>
            <XAxis type="number" allowDecimals={allowDecimals} />
            <YAxis
              dataKey={labelDataKey}
              tickFormatter={tickFormatter}
              type="category"
              width={verticalLayoutYAxisWidth}
            />
          </>
        )}

        {showLegend && <Legend verticalAlign="top" />}

        <Tooltip cursor={{ fill: 'transparent' }} />
        {dataKeys.map((dataKey, index) => {
          const barFill = dataColors[index] ?? defaultBarFill
          const activeBarFill = Colors.lightenColor(barFill, 10)
          return (
            <Bar
              key={dataKey}
              dataKey={dataKey}
              name={dataNames?.[index]}
              fill={barFill}
              maxBarSize={maxBarSize}
              activeBar={<Rectangle fill={activeBarFill} stroke={activeBarStroke} />}
            />
          )
        })}
      </ReChartsBarChart>
    </ChartWrapper>
  )
}
