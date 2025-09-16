import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

const metrics = [
  {
    title: "Total Impressions",
    value: "45.2K",
    change: 12.5,
    period: "vs last month"
  },
  {
    title: "Click-through Rate",
    value: "3.2%",
    change: -0.8,
    period: "vs last month"
  },
  {
    title: "Lead Conversion",
    value: "8.4%",
    change: 2.1,
    period: "vs last month"
  },
  {
    title: "Cost per Lead",
    value: "$12.50",
    change: -15.3,
    period: "vs last month"
  },
  {
    title: "Engagement Score",
    value: "7.8/10",
    change: 0,
    period: "vs last month"
  },
  {
    title: "Active Communities",
    value: "23",
    change: 4.3,
    period: "vs last month"
  }
]

function getTrendIcon(change: number) {
  if (change > 0) return <TrendingUp className="h-4 w-4 text-green-600" />
  if (change < 0) return <TrendingDown className="h-4 w-4 text-red-600" />
  return <Minus className="h-4 w-4 text-muted-foreground" />
}

function getTrendColor(change: number) {
  if (change > 0) return "text-green-600"
  if (change < 0) return "text-red-600"
  return "text-muted-foreground"
}

export function AnalyticsMetrics() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {metrics.map((metric, index) => (
        <Card key={index}>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {metric.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold">{metric.value}</div>
              <div className="flex items-center space-x-1">
                {getTrendIcon(metric.change)}
              </div>
            </div>
            <div className="flex items-center mt-2">
              <span className={`text-sm font-medium ${getTrendColor(metric.change)}`}>
                {metric.change > 0 ? '+' : ''}{metric.change}%
              </span>
              <span className="text-sm text-muted-foreground ml-1">
                {metric.period}
              </span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}