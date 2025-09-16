'use client'

import { useState, useMemo } from 'react'
import {
  AnalyticsFilters,
  AnalyticsSummary,
  RedditPostMetrics,
  TrafficMetrics,
  LeadMetrics,
  SubredditPerformance,
  CampaignMetrics,
  ConversionFunnel,
  TimeSeriesData,
  AnalyticsExport
} from '@/types/analytics'
import {
  sampleRedditMetrics,
  sampleTrafficMetrics,
  sampleLeadMetrics,
  sampleSubredditPerformance,
  sampleCampaignMetrics,
  sampleConversionFunnel,
  sampleAnalyticsSummary,
  generateTimeSeriesData
} from '@/data/analytics'

export function useAnalytics() {
  const [filters, setFilters] = useState<AnalyticsFilters>({
    date_range: {
      start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      end: new Date().toISOString().split('T')[0],
      preset: '30d'
    },
    subreddits: [],
    campaigns: [],
    metrics: [],
    granularity: 'day',
    compare_period: false
  })

  // Memoized data based on filters
  const filteredData = useMemo(() => {
    const startDate = new Date(filters.date_range.start)
    const endDate = new Date(filters.date_range.end)

    // Filter Reddit metrics
    const redditMetrics = sampleRedditMetrics.filter(metric => {
      const metricDate = new Date(metric.created_at)
      const dateInRange = metricDate >= startDate && metricDate <= endDate
      const subredditMatch = filters.subreddits.length === 0 ||
                            filters.subreddits.includes(metric.subreddit)
      return dateInRange && subredditMatch
    })

    // Filter traffic metrics
    const trafficMetrics = sampleTrafficMetrics.filter(metric => {
      const metricDate = new Date(metric.date)
      return metricDate >= startDate && metricDate <= endDate
    })

    // Filter lead metrics
    const leadMetrics = sampleLeadMetrics.filter(metric => {
      const metricDate = new Date(metric.date)
      return metricDate >= startDate && metricDate <= endDate
    })

    // Filter subreddit performance
    const subredditPerformance = sampleSubredditPerformance.filter(perf =>
      filters.subreddits.length === 0 || filters.subreddits.includes(perf.subreddit)
    )

    return {
      redditMetrics,
      trafficMetrics,
      leadMetrics,
      subredditPerformance
    }
  }, [filters])

  // Generate time series data for charts
  const timeSeriesData = useMemo(() => {
    const days = Math.ceil((new Date(filters.date_range.end).getTime() -
                          new Date(filters.date_range.start).getTime()) /
                          (1000 * 60 * 60 * 24))

    return {
      reddit: {
        upvotes: generateTimeSeriesData(days, 150, 50),
        comments: generateTimeSeriesData(days, 45, 15),
        engagement_rate: generateTimeSeriesData(days, 10.2, 3.5),
        clicks: generateTimeSeriesData(days, 320, 100)
      },
      traffic: {
        visits: generateTimeSeriesData(days, 180, 60),
        pageviews: generateTimeSeriesData(days, 450, 150),
        bounce_rate: generateTimeSeriesData(days, 48.5, 8),
        conversion_rate: generateTimeSeriesData(days, 2.8, 1.2)
      },
      leads: {
        discovered: generateTimeSeriesData(days, 12, 4),
        contacted: generateTimeSeriesData(days, 8, 3),
        qualified: generateTimeSeriesData(days, 4, 2),
        converted: generateTimeSeriesData(days, 1.2, 0.8)
      },
      revenue: generateTimeSeriesData(days, 450, 180)
    }
  }, [filters.date_range])

  // Calculate summary statistics
  const summary = useMemo((): AnalyticsSummary => {
    const days = Math.ceil((new Date(filters.date_range.end).getTime() -
                          new Date(filters.date_range.start).getTime()) /
                          (1000 * 60 * 60 * 24))

    const totalRedditMetrics = filteredData.redditMetrics.reduce((acc, metric) => ({
      upvotes: acc.upvotes + metric.upvotes,
      comments: acc.comments + metric.comments,
      clicks: acc.clicks + metric.clicks
    }), { upvotes: 0, comments: 0, clicks: 0 })

    const totalTrafficMetrics = filteredData.trafficMetrics.reduce((acc, metric) => ({
      visits: acc.visits + metric.reddit_visits,
      pageviews: acc.pageviews + metric.reddit_pageviews,
      revenue: acc.revenue + metric.revenue
    }), { visits: 0, pageviews: 0, revenue: 0 })

    const totalLeadMetrics = filteredData.leadMetrics.reduce((acc, metric) => ({
      discovered: acc.discovered + metric.leads_discovered,
      contacted: acc.contacted + metric.leads_contacted,
      converted: acc.converted + metric.leads_converted
    }), { discovered: 0, contacted: 0, converted: 0 })

    return {
      period: {
        start: filters.date_range.start,
        end: filters.date_range.end,
        days
      },
      reddit_metrics: {
        total_posts: filteredData.redditMetrics.length,
        total_upvotes: totalRedditMetrics.upvotes,
        total_comments: totalRedditMetrics.comments,
        avg_engagement_rate: filteredData.redditMetrics.length > 0 ?
          filteredData.redditMetrics.reduce((acc, m) => acc + m.engagement_rate, 0) / filteredData.redditMetrics.length : 0,
        best_performing_subreddit: filteredData.subredditPerformance[0]?.subreddit || 'r/entrepreneur',
        trending_posts: filteredData.redditMetrics.filter(m => m.upvotes > 500).length
      },
      traffic_metrics: {
        total_visits: totalTrafficMetrics.visits,
        total_pageviews: totalTrafficMetrics.pageviews,
        avg_bounce_rate: filteredData.trafficMetrics.length > 0 ?
          filteredData.trafficMetrics.reduce((acc, m) => acc + m.bounce_rate, 0) / filteredData.trafficMetrics.length : 0,
        avg_session_duration: filteredData.trafficMetrics.length > 0 ?
          filteredData.trafficMetrics.reduce((acc, m) => acc + m.avg_session_duration, 0) / filteredData.trafficMetrics.length : 0,
        conversion_rate: filteredData.trafficMetrics.length > 0 ?
          filteredData.trafficMetrics.reduce((acc, m) => acc + m.conversion_rate, 0) / filteredData.trafficMetrics.length : 0,
        total_revenue: totalTrafficMetrics.revenue
      },
      lead_metrics: {
        leads_discovered: totalLeadMetrics.discovered,
        leads_contacted: totalLeadMetrics.contacted,
        leads_converted: totalLeadMetrics.converted,
        avg_lead_score: filteredData.leadMetrics.length > 0 ?
          filteredData.leadMetrics.reduce((acc, m) => acc + m.avg_lead_score, 0) / filteredData.leadMetrics.length : 0,
        conversion_rate: totalLeadMetrics.discovered > 0 ?
          (totalLeadMetrics.converted / totalLeadMetrics.discovered) * 100 : 0,
        revenue_per_lead: totalLeadMetrics.converted > 0 ?
          totalTrafficMetrics.revenue / totalLeadMetrics.converted : 0
      },
      growth_metrics: {
        reddit_growth: 23.4, // Mock growth data
        traffic_growth: 18.7,
        lead_growth: 31.2,
        revenue_growth: 28.9
      }
    }
  }, [filteredData, filters.date_range])

  // Available filter options
  const availableSubreddits = useMemo(() => [
    'r/entrepreneur',
    'r/marketing',
    'r/startups',
    'r/saas',
    'r/growthhacking',
    'r/business',
    'r/smallbusiness'
  ], [])

  const availableCampaigns = useMemo(() => [
    'Q1 Reddit Growth Campaign',
    'SaaS Communities Outreach',
    'Product Launch Campaign',
    'Brand Awareness Initiative'
  ], [])

  // Chart data preparation
  const chartData = useMemo(() => {
    // Combine data for multi-line charts
    const combinedData = timeSeriesData.reddit.upvotes.map((item, index) => ({
      date: item.date,
      upvotes: item.value,
      comments: timeSeriesData.reddit.comments[index]?.value || 0,
      clicks: timeSeriesData.reddit.clicks[index]?.value || 0,
      visits: timeSeriesData.traffic.visits[index]?.value || 0,
      leads: timeSeriesData.leads.discovered[index]?.value || 0,
      revenue: timeSeriesData.revenue[index]?.value || 0
    }))

    return {
      combined: combinedData,
      reddit: timeSeriesData.reddit,
      traffic: timeSeriesData.traffic,
      leads: timeSeriesData.leads,
      revenue: timeSeriesData.revenue
    }
  }, [timeSeriesData])

  // Export functionality
  const exportReport = (config: AnalyticsExport) => {
    const data = {
      summary,
      reddit_metrics: filteredData.redditMetrics,
      traffic_metrics: filteredData.trafficMetrics,
      lead_metrics: filteredData.leadMetrics,
      subreddit_performance: filteredData.subredditPerformance,
      chart_data: chartData.combined
    }

    // In a real implementation, this would generate and download the report
    console.log('Exporting analytics report:', config, data)

    // Mock file download
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `analytics-report-${filters.date_range.start}-to-${filters.date_range.end}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  // Refresh data (in real app, would make API calls)
  const refreshData = () => {
    console.log('Refreshing analytics data...')
    // In real implementation, would trigger API calls to refresh data
  }

  return {
    filters,
    setFilters,
    summary,
    chartData,
    timeSeriesData,
    filteredData: {
      ...filteredData,
      campaigns: sampleCampaignMetrics,
      conversionFunnel: sampleConversionFunnel
    },
    availableSubreddits,
    availableCampaigns,
    exportReport,
    refreshData
  }
}