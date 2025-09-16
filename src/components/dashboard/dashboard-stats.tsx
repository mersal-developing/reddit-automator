import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, Users, MessageSquare, Target } from "lucide-react"

const stats = [
  {
    title: "Total Leads",
    value: "1,234",
    change: "+12%",
    icon: Target,
  },
  {
    title: "Active Communities",
    value: "23",
    change: "+5%",
    icon: Users,
  },
  {
    title: "Posts This Month",
    value: "156",
    change: "+18%",
    icon: MessageSquare,
  },
  {
    title: "Engagement Rate",
    value: "8.4%",
    change: "+2.1%",
    icon: TrendingUp,
  },
]

export function DashboardStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon
        return (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">{stat.change}</span> from last month
              </p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}