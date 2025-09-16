'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/dashboard/layout'
import {
  MetricCard,
  TimeSeriesChart,
  AreaChartComponent,
  BarChartComponent,
  PieChartComponent,
  FunnelChartComponent,
  ComposedChartComponent
} from '@/components/analytics/charts'
import { AnalyticsFiltersComponent } from '@/components/analytics/analytics-filters'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { useAnalytics } from '@/hooks/use-analytics'
import { AnalyticsExport } from '@/types/analytics'
import {
  TrendingUp,
  Users,
  MousePointer,
  DollarSign,
  Target,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  BarChart3,
  PieChart,
  LineChart,
  Download,
  RefreshCw
} from 'lucide-react'

export default function AnalyticsPage() {
  const {
    filters,
    setFilters,
    summary,
    chartData,
    filteredData,
    availableSubreddits,
    availableCampaigns,
    exportReport,
    refreshData
  } = useAnalytics()

  const [activeTab, setActiveTab] = useState('overview')

  const handleExport = () => {
    const config: AnalyticsExport = {
      format: 'json',
      sections: ['overview', 'reddit', 'traffic', 'leads', 'conversions'],
      filters,
      include_charts: true,
      include_raw_data: true
    }
    exportReport(config)
  }

  const getTrendIcon = (value: number) => {
    return value > 0 ? (
      <ArrowUpRight className="h-4 w-4 text-green-500" />
    ) : value < 0 ? (
      <ArrowDownRight className="h-4 w-4 text-red-500" />
    ) : null
  }

  const formatNumber = (num: number, decimals = 0) => {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }).format(num)
  }

  const formatCurrency = (num: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(num)
  }

  return (
    <DashboardLayout title="Analytics Dashboard">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Analytics Overview</h2>
            <p className="text-muted-foreground">
              Track your Reddit marketing performance and ROI
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={refreshData}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
            <Button onClick={handleExport}>
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <MetricCard
            title="Total Revenue"
            value={formatCurrency(summary.traffic_metrics.total_revenue)}
            description="From Reddit traffic"
            trend={{
              value: summary.growth_metrics.revenue_growth,
              direction: summary.growth_metrics.revenue_growth > 0 ? 'up' : 'down'
            }}
            icon={<DollarSign className="h-4 w-4 text-muted-foreground" />}
          />

          <MetricCard
            title="Reddit Traffic"
            value={formatNumber(summary.traffic_metrics.total_visits)}
            description="Total visits from Reddit"
            trend={{
              value: summary.growth_metrics.traffic_growth,
              direction: summary.growth_metrics.traffic_growth > 0 ? 'up' : 'down'
            }}
            icon={<Users className="h-4 w-4 text-muted-foreground" />}
          />

          <MetricCard
            title="Leads Generated"
            value={formatNumber(summary.lead_metrics.leads_discovered)}
            description={`${summary.lead_metrics.conversion_rate.toFixed(1)}% conversion rate`}
            trend={{
              value: summary.growth_metrics.lead_growth,
              direction: summary.growth_metrics.lead_growth > 0 ? 'up' : 'down'
            }}
            icon={<Target className="h-4 w-4 text-muted-foreground" />}
          />

          <MetricCard
            title="Engagement Rate"
            value={`${summary.reddit_metrics.avg_engagement_rate.toFixed(1)}%`}
            description="Average across all posts"
            trend={{
              value: summary.growth_metrics.reddit_growth,
              direction: summary.growth_metrics.reddit_growth > 0 ? 'up' : 'down'
            }}
            icon={<TrendingUp className="h-4 w-4 text-muted-foreground" />}
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-4">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <AnalyticsFiltersComponent
              filters={filters}
              onFiltersChange={setFilters}
              availableSubreddits={availableSubreddits}
              availableCampaigns={availableCampaigns}
              onRefresh={refreshData}
              onExport={handleExport}
            />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="overview" className="flex items-center gap-2">
                  <BarChart3 className="w-4 h-4" />
                  Overview
                </TabsTrigger>
                <TabsTrigger value="reddit" className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  Reddit
                </TabsTrigger>
                <TabsTrigger value="traffic" className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Traffic
                </TabsTrigger>
                <TabsTrigger value="leads" className="flex items-center gap-2">
                  <Target className="w-4 h-4" />
                  Leads
                </TabsTrigger>
                <TabsTrigger value="conversions" className="flex items-center gap-2">
                  <PieChart className="w-4 h-4" />
                  Funnel
                </TabsTrigger>
              </TabsList>

              <div className="mt-6 space-y-6">
                <TabsContent value="overview" className="space-y-6">
                  {/* Revenue & Traffic Overview */}
                  <ComposedChartComponent
                    title="Revenue & Traffic Trends"
                    description="Daily revenue and traffic from Reddit"
                    data={chartData.combined}
                    bars={[
                      { key: 'visits', name: 'Visits', color: '#8884d8' }
                    ]}
                    lines={[
                      { key: 'revenue', name: 'Revenue ($)', color: '#82ca9d' }
                    ]}
                    height={400}
                  />

                  {/* Key Metrics Grid */}
                  <div className="grid gap-6 md:grid-cols-2">
                    <AreaChartComponent
                      title="Reddit Engagement"
                      description="Upvotes, comments, and clicks over time"
                      data={chartData.combined}
                      areas={[
                        { key: 'upvotes', name: 'Upvotes', color: '#8884d8', stackId: '1' },
                        { key: 'comments', name: 'Comments', color: '#82ca9d', stackId: '1' },
                        { key: 'clicks', name: 'Clicks', color: '#ffc658', stackId: '1' }
                      ]}
                    />

                    <TimeSeriesChart
                      title="Lead Generation"
                      description="Daily lead discovery and conversion"
                      data={chartData.combined}
                      lines={[
                        { key: 'leads', name: 'Leads Discovered', color: '#ff7c7c' }
                      ]}
                    />
                  </div>

                  {/* Subreddit Performance */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Top Performing Subreddits</CardTitle>
                      <CardDescription>
                        Performance metrics by community
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Subreddit</TableHead>
                            <TableHead>Posts</TableHead>
                            <TableHead>Upvotes</TableHead>
                            <TableHead>Engagement</TableHead>
                            <TableHead>Clicks</TableHead>
                            <TableHead>Revenue</TableHead>
                            <TableHead>ROI</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {filteredData.subredditPerformance.map((subreddit) => (
                            <TableRow key={subreddit.subreddit}>
                              <TableCell className="font-medium">
                                {subreddit.subreddit}
                                {getTrendIcon(subreddit.trend === 'up' ? 1 : subreddit.trend === 'down' ? -1 : 0)}
                              </TableCell>
                              <TableCell>{subreddit.posts_count}</TableCell>
                              <TableCell>{formatNumber(subreddit.total_upvotes)}</TableCell>
                              <TableCell>{subreddit.avg_engagement_rate.toFixed(1)}%</TableCell>
                              <TableCell>{formatNumber(subreddit.total_clicks)}</TableCell>
                              <TableCell>{formatCurrency(subreddit.revenue)}</TableCell>
                              <TableCell>
                                <Badge variant={subreddit.roi > 3 ? "default" : "secondary"}>
                                  {subreddit.roi.toFixed(1)}x
                                </Badge>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="reddit" className="space-y-6">
                  <TimeSeriesChart
                    title="Reddit Post Performance"
                    description="Daily upvotes, comments, and engagement metrics"
                    data={chartData.combined}
                    lines={[
                      { key: 'upvotes', name: 'Upvotes', color: '#8884d8' },
                      { key: 'comments', name: 'Comments', color: '#82ca9d' },
                      { key: 'clicks', name: 'Clicks', color: '#ffc658' }
                    ]}
                    height={400}
                  />

                  <div className="grid gap-6 md:grid-cols-2">
                    <BarChartComponent
                      title="Top Posts by Engagement"
                      description="Best performing Reddit posts"
                      data={filteredData.redditMetrics.slice(0, 5).map(post => ({
                        name: post.title.substring(0, 30) + '...',
                        upvotes: post.upvotes,
                        comments: post.comments,
                        engagement: post.engagement_rate
                      }))}
                      bars={[
                        { key: 'upvotes', name: 'Upvotes', color: '#8884d8' },
                        { key: 'comments', name: 'Comments', color: '#82ca9d' }
                      ]}
                      horizontal
                    />

                    <PieChartComponent
                      title="Traffic by Subreddit"
                      description="Distribution of clicks across communities"
                      data={filteredData.subredditPerformance.map(sub => ({
                        name: sub.subreddit,
                        value: sub.total_clicks
                      }))}
                    />
                  </div>

                  <Card>
                    <CardHeader>
                      <CardTitle>Reddit Metrics Summary</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid gap-4 md:grid-cols-3">
                        <div className="text-center">
                          <div className="text-3xl font-bold text-blue-600">
                            {formatNumber(summary.reddit_metrics.total_posts)}
                          </div>
                          <div className="text-sm text-muted-foreground">Total Posts</div>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-green-600">
                            {formatNumber(summary.reddit_metrics.total_upvotes)}
                          </div>
                          <div className="text-sm text-muted-foreground">Total Upvotes</div>
                        </div>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-purple-600">
                            {formatNumber(summary.reddit_metrics.trending_posts)}
                          </div>
                          <div className="text-sm text-muted-foreground">Trending Posts</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="traffic" className="space-y-6">
                  <ComposedChartComponent
                    title="Traffic & Conversion Analysis"
                    description="Website visits and conversion rates from Reddit"
                    data={chartData.combined}
                    bars={[
                      { key: 'visits', name: 'Daily Visits', color: '#8884d8' }
                    ]}
                    lines={[
                      { key: 'revenue', name: 'Daily Revenue', color: '#82ca9d' }
                    ]}
                    height={400}
                  />

                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <MetricCard
                      title="Total Visits"
                      value={formatNumber(summary.traffic_metrics.total_visits)}
                      description="From Reddit traffic"
                      icon={<Users className="h-4 w-4 text-muted-foreground" />}
                    />
                    <MetricCard
                      title="Page Views"
                      value={formatNumber(summary.traffic_metrics.total_pageviews)}
                      description={`${(summary.traffic_metrics.total_pageviews / summary.traffic_metrics.total_visits).toFixed(1)} per visit`}
                      icon={<MousePointer className="h-4 w-4 text-muted-foreground" />}
                    />
                    <MetricCard
                      title="Bounce Rate"
                      value={`${summary.traffic_metrics.avg_bounce_rate.toFixed(1)}%`}
                      description="Average bounce rate"
                      icon={<TrendingUp className="h-4 w-4 text-muted-foreground" />}
                    />
                    <MetricCard
                      title="Avg. Session"
                      value={`${Math.floor(summary.traffic_metrics.avg_session_duration / 60)}m ${Math.floor(summary.traffic_metrics.avg_session_duration % 60)}s`}
                      description="Time on site"
                      icon={<Calendar className="h-4 w-4 text-muted-foreground" />}
                    />
                  </div>
                </TabsContent>

                <TabsContent value="leads" className="space-y-6">
                  <TimeSeriesChart
                    title="Lead Generation Pipeline"
                    description="Daily lead discovery, contact, and conversion"
                    data={chartData.combined.map(item => ({
                      ...item,
                      discovered: chartData.leads.discovered.find(l => l.date === item.date)?.value || 0,
                      contacted: chartData.leads.contacted.find(l => l.date === item.date)?.value || 0,
                      qualified: chartData.leads.qualified.find(l => l.date === item.date)?.value || 0,
                      converted: chartData.leads.converted.find(l => l.date === item.date)?.value || 0
                    }))}
                    lines={[
                      { key: 'discovered', name: 'Discovered', color: '#8884d8' },
                      { key: 'contacted', name: 'Contacted', color: '#82ca9d' },
                      { key: 'qualified', name: 'Qualified', color: '#ffc658' },
                      { key: 'converted', name: 'Converted', color: '#ff7c7c' }
                    ]}
                    height={400}
                  />

                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <MetricCard
                      title="Leads Discovered"
                      value={formatNumber(summary.lead_metrics.leads_discovered)}
                      description="Total leads found"
                      icon={<Target className="h-4 w-4 text-muted-foreground" />}
                    />
                    <MetricCard
                      title="Leads Contacted"
                      value={formatNumber(summary.lead_metrics.leads_contacted)}
                      description={`${(summary.lead_metrics.leads_contacted / summary.lead_metrics.leads_discovered * 100).toFixed(1)}% of discovered`}
                      icon={<Users className="h-4 w-4 text-muted-foreground" />}
                    />
                    <MetricCard
                      title="Conversions"
                      value={formatNumber(summary.lead_metrics.leads_converted)}
                      description={`${summary.lead_metrics.conversion_rate.toFixed(1)}% conversion rate`}
                      icon={<TrendingUp className="h-4 w-4 text-muted-foreground" />}
                    />
                    <MetricCard
                      title="Revenue/Lead"
                      value={formatCurrency(summary.lead_metrics.revenue_per_lead)}
                      description="Average lead value"
                      icon={<DollarSign className="h-4 w-4 text-muted-foreground" />}
                    />
                  </div>
                </TabsContent>

                <TabsContent value="conversions" className="space-y-6">
                  <FunnelChartComponent
                    title="Conversion Funnel"
                    description="User journey from Reddit to customer"
                    data={filteredData.conversionFunnel}
                    height={500}
                  />

                  <div className="grid gap-6 md:grid-cols-2">
                    <PieChartComponent
                      title="Lead Sources"
                      description="Breakdown by subreddit"
                      data={filteredData.subredditPerformance.map(sub => ({
                        name: sub.subreddit,
                        value: sub.posts_count
                      }))}
                    />

                    <Card>
                      <CardHeader>
                        <CardTitle>Conversion Metrics</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex justify-between">
                            <span>Click-through Rate</span>
                            <Badge variant="secondary">
                              {((chartData.combined.reduce((acc, item) => acc + item.clicks, 0) /
                                chartData.combined.reduce((acc, item) => acc + item.visits, 0)) * 100).toFixed(1)}%
                            </Badge>
                          </div>
                          <div className="flex justify-between">
                            <span>Lead Conversion Rate</span>
                            <Badge variant="secondary">
                              {summary.lead_metrics.conversion_rate.toFixed(1)}%
                            </Badge>
                          </div>
                          <div className="flex justify-between">
                            <span>Customer Conversion Rate</span>
                            <Badge variant="secondary">
                              {summary.traffic_metrics.conversion_rate.toFixed(1)}%
                            </Badge>
                          </div>
                          <div className="flex justify-between">
                            <span>Overall ROI</span>
                            <Badge variant="default">
                              {(summary.traffic_metrics.total_revenue / 1000).toFixed(1)}x
                            </Badge>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </div>
            </Tabs>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}