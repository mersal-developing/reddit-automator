'use client'

import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  ComposedChart,
  FunnelChart,
  Funnel,
  LabelList
} from 'recharts'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

const CHART_COLORS = [
  '#8884d8', '#82ca9d', '#ffc658', '#ff7c7c', '#8dd1e1',
  '#d084d0', '#87d068', '#ffb366', '#ff9999', '#66b3ff'
]

interface MetricCardProps {
  title: string
  value: string | number
  description?: string
  trend?: {
    value: number
    direction: 'up' | 'down' | 'neutral'
  }
  icon?: React.ReactNode
}

export function MetricCard({ title, value, description, trend, icon }: MetricCardProps) {
  const getTrendIcon = () => {
    if (!trend) return null

    switch (trend.direction) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-green-500" />
      case 'down':
        return <TrendingDown className="h-4 w-4 text-red-500" />
      default:
        return <Minus className="h-4 w-4 text-gray-500" />
    }
  }

  const getTrendColor = () => {
    if (!trend) return 'text-muted-foreground'

    switch (trend.direction) {
      case 'up':
        return 'text-green-600'
      case 'down':
        return 'text-red-600'
      default:
        return 'text-muted-foreground'
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <div className="flex items-center gap-2 text-xs">
          {description && (
            <p className="text-muted-foreground">{description}</p>
          )}
          {trend && (
            <div className={`flex items-center gap-1 ${getTrendColor()}`}>
              {getTrendIcon()}
              <span>{Math.abs(trend.value)}%</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

interface TimeSeriesChartProps {
  title: string
  description?: string
  data: Array<{ date: string; [key: string]: any }>
  lines: Array<{
    key: string
    name: string
    color?: string
    type?: 'monotone' | 'linear' | 'step'
  }>
  height?: number
}

export function TimeSeriesChart({
  title,
  description,
  data,
  lines,
  height = 300
}: TimeSeriesChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={height}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="date"
              tickFormatter={(value) => new Date(value).toLocaleDateString(undefined, {
                month: 'short',
                day: 'numeric'
              })}
            />
            <YAxis />
            <Tooltip
              labelFormatter={(value) => new Date(value).toLocaleDateString()}
              formatter={(value: number) => [
                typeof value === 'number' ? value.toLocaleString() : value,
                ''
              ]}
            />
            <Legend />
            {lines.map((line, index) => (
              <Line
                key={line.key}
                type={line.type || 'monotone'}
                dataKey={line.key}
                name={line.name}
                stroke={line.color || CHART_COLORS[index % CHART_COLORS.length]}
                strokeWidth={2}
                dot={{ fill: line.color || CHART_COLORS[index % CHART_COLORS.length], r: 4 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

interface AreaChartProps {
  title: string
  description?: string
  data: Array<{ [key: string]: any }>
  areas: Array<{
    key: string
    name: string
    color?: string
    stackId?: string
  }>
  height?: number
}

export function AreaChartComponent({
  title,
  description,
  data,
  areas,
  height = 300
}: AreaChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={height}>
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="date"
              tickFormatter={(value) => new Date(value).toLocaleDateString(undefined, {
                month: 'short',
                day: 'numeric'
              })}
            />
            <YAxis />
            <Tooltip
              labelFormatter={(value) => new Date(value).toLocaleDateString()}
            />
            <Legend />
            {areas.map((area, index) => (
              <Area
                key={area.key}
                type="monotone"
                dataKey={area.key}
                name={area.name}
                stackId={area.stackId}
                stroke={area.color || CHART_COLORS[index % CHART_COLORS.length]}
                fill={area.color || CHART_COLORS[index % CHART_COLORS.length]}
                fillOpacity={0.3}
              />
            ))}
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

interface BarChartProps {
  title: string
  description?: string
  data: Array<{ [key: string]: any }>
  bars: Array<{
    key: string
    name: string
    color?: string
  }>
  height?: number
  horizontal?: boolean
}

export function BarChartComponent({
  title,
  description,
  data,
  bars,
  height = 300,
  horizontal = false
}: BarChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={height}>
          <BarChart data={data} layout={horizontal ? 'horizontal' : 'vertical'}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              type={horizontal ? 'number' : 'category'}
              dataKey={horizontal ? undefined : 'name'}
            />
            <YAxis
              type={horizontal ? 'category' : 'number'}
              dataKey={horizontal ? 'name' : undefined}
              width={horizontal ? 100 : undefined}
            />
            <Tooltip />
            <Legend />
            {bars.map((bar, index) => (
              <Bar
                key={bar.key}
                dataKey={bar.key}
                name={bar.name}
                fill={bar.color || CHART_COLORS[index % CHART_COLORS.length]}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

interface PieChartProps {
  title: string
  description?: string
  data: Array<{ name: string; value: number; color?: string }>
  height?: number
  showLegend?: boolean
}

export function PieChartComponent({
  title,
  description,
  data,
  height = 300,
  showLegend = true
}: PieChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={height}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.color || CHART_COLORS[index % CHART_COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip formatter={(value: number) => [value.toLocaleString(), '']} />
            {showLegend && <Legend />}
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

interface FunnelChartProps {
  title: string
  description?: string
  data: Array<{
    stage: string
    count: number
    percentage: number
    drop_off?: number
  }>
  height?: number
}

export function FunnelChartComponent({
  title,
  description,
  data,
  height = 400
}: FunnelChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {data.map((item, index) => (
            <div key={item.stage} className="relative">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className="text-sm font-medium">{item.stage}</div>
                  {item.drop_off !== undefined && index > 0 && (
                    <Badge variant="secondary" className="text-xs">
                      -{item.drop_off.toFixed(1)}%
                    </Badge>
                  )}
                </div>
                <div className="text-sm text-muted-foreground">
                  {item.count.toLocaleString()} ({item.percentage}%)
                </div>
              </div>
              <div
                className="h-8 bg-gradient-to-r from-blue-500 to-blue-300 rounded transition-all duration-300"
                style={{
                  width: `${Math.max(item.percentage, 5)}%`,
                  opacity: 1 - (index * 0.1)
                }}
              />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

interface ComposedChartProps {
  title: string
  description?: string
  data: Array<{ [key: string]: any }>
  lines?: Array<{ key: string; name: string; color?: string }>
  bars?: Array<{ key: string; name: string; color?: string }>
  height?: number
}

export function ComposedChartComponent({
  title,
  description,
  data,
  lines = [],
  bars = [],
  height = 300
}: ComposedChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={height}>
          <ComposedChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="date"
              tickFormatter={(value) => new Date(value).toLocaleDateString(undefined, {
                month: 'short',
                day: 'numeric'
              })}
            />
            <YAxis />
            <Tooltip
              labelFormatter={(value) => new Date(value).toLocaleDateString()}
            />
            <Legend />
            {bars.map((bar, index) => (
              <Bar
                key={bar.key}
                dataKey={bar.key}
                name={bar.name}
                fill={bar.color || CHART_COLORS[index % CHART_COLORS.length]}
              />
            ))}
            {lines.map((line, index) => (
              <Line
                key={line.key}
                type="monotone"
                dataKey={line.key}
                name={line.name}
                stroke={line.color || CHART_COLORS[(bars.length + index) % CHART_COLORS.length]}
                strokeWidth={2}
              />
            ))}
          </ComposedChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}