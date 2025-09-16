export interface RedditPostMetrics {
  id: string
  post_id: string
  title: string
  subreddit: string
  created_at: string
  upvotes: number
  downvotes: number
  comments: number
  upvote_ratio: number
  engagement_rate: number
  reach: number
  clicks: number
  shares: number
  saved: number
  awards: number
  cost_per_engagement?: number
  roi?: number
}

export interface TrafficMetrics {
  date: string
  reddit_visits: number
  reddit_pageviews: number
  bounce_rate: number
  avg_session_duration: number
  pages_per_session: number
  new_users: number
  returning_users: number
  conversion_rate: number
  revenue: number
  source_breakdown: {
    [subreddit: string]: {
      visits: number
      conversions: number
      revenue: number
    }
  }
}

export interface LeadMetrics {
  date: string
  leads_discovered: number
  leads_contacted: number
  leads_qualified: number
  leads_converted: number
  avg_lead_score: number
  conversion_rate: number
  cost_per_lead: number
  revenue_per_lead: number
  lead_sources: {
    [subreddit: string]: {
      count: number
      quality_score: number
      conversion_rate: number
    }
  }
}

export interface ConversionFunnel {
  stage: string
  count: number
  percentage: number
  drop_off?: number
}

export interface TimeSeriesData {
  date: string
  value: number
  change?: number
  metadata?: Record<string, any>
}

export interface SubredditPerformance {
  subreddit: string
  posts_count: number
  total_upvotes: number
  total_comments: number
  avg_engagement_rate: number
  total_clicks: number
  conversion_rate: number
  revenue: number
  roi: number
  best_performing_post: {
    title: string
    upvotes: number
    comments: number
    engagement_rate: number
  }
  trend: 'up' | 'down' | 'stable'
}

export interface CampaignMetrics {
  id: string
  name: string
  start_date: string
  end_date: string
  status: 'active' | 'completed' | 'paused'
  budget: number
  spend: number
  posts_count: number
  total_reach: number
  total_engagement: number
  leads_generated: number
  conversions: number
  revenue: number
  roi: number
  cpc: number // cost per click
  cpl: number // cost per lead
  cpa: number // cost per acquisition
}

export interface AnalyticsFilters {
  date_range: {
    start: string
    end: string
    preset?: '7d' | '30d' | '90d' | '1y' | 'custom'
  }
  subreddits: string[]
  campaigns: string[]
  metrics: string[]
  granularity: 'day' | 'week' | 'month'
  compare_period: boolean
}

export interface AnalyticsExport {
  format: 'csv' | 'xlsx' | 'pdf'
  sections: ('overview' | 'reddit' | 'traffic' | 'leads' | 'conversions')[]
  filters: AnalyticsFilters
  include_charts: boolean
  include_raw_data: boolean
}

export interface AnalyticsSummary {
  period: {
    start: string
    end: string
    days: number
  }
  reddit_metrics: {
    total_posts: number
    total_upvotes: number
    total_comments: number
    avg_engagement_rate: number
    best_performing_subreddit: string
    trending_posts: number
  }
  traffic_metrics: {
    total_visits: number
    total_pageviews: number
    avg_bounce_rate: number
    avg_session_duration: number
    conversion_rate: number
    total_revenue: number
  }
  lead_metrics: {
    leads_discovered: number
    leads_contacted: number
    leads_converted: number
    avg_lead_score: number
    conversion_rate: number
    revenue_per_lead: number
  }
  growth_metrics: {
    reddit_growth: number
    traffic_growth: number
    lead_growth: number
    revenue_growth: number
  }
}

export interface ChartData {
  labels: string[]
  datasets: {
    label: string
    data: number[]
    color?: string
    type?: 'line' | 'bar' | 'area'
  }[]
}

export interface DashboardWidget {
  id: string
  title: string
  type: 'metric' | 'chart' | 'table' | 'funnel'
  size: 'sm' | 'md' | 'lg' | 'xl'
  data: any
  config?: Record<string, any>
}