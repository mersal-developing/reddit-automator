import {
  RedditPostMetrics,
  TrafficMetrics,
  LeadMetrics,
  SubredditPerformance,
  CampaignMetrics,
  AnalyticsSummary,
  ConversionFunnel,
  TimeSeriesData
} from '@/types/analytics'

// Helper function to generate dates
const generateDates = (days: number) => {
  const dates = []
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    dates.push(date.toISOString().split('T')[0])
  }
  return dates
}

// Sample Reddit post metrics
export const sampleRedditMetrics: RedditPostMetrics[] = [
  {
    id: '1',
    post_id: 'abc123',
    title: 'How we grew our SaaS to $50k MRR using Reddit marketing',
    subreddit: 'r/entrepreneur',
    created_at: '2024-01-10T10:00:00Z',
    upvotes: 1247,
    downvotes: 89,
    comments: 143,
    upvote_ratio: 0.93,
    engagement_rate: 11.5,
    reach: 12500,
    clicks: 892,
    shares: 34,
    saved: 78,
    awards: 3,
    cost_per_engagement: 0.12,
    roi: 4.2
  },
  {
    id: '2',
    post_id: 'def456',
    title: 'Free tool: Reddit analytics dashboard I built',
    subreddit: 'r/marketing',
    created_at: '2024-01-12T14:30:00Z',
    upvotes: 892,
    downvotes: 67,
    comments: 89,
    upvote_ratio: 0.91,
    engagement_rate: 9.8,
    reach: 9800,
    clicks: 567,
    shares: 23,
    saved: 45,
    awards: 1,
    cost_per_engagement: 0.15,
    roi: 3.1
  },
  {
    id: '3',
    post_id: 'ghi789',
    title: 'AMA: Bootstrapped founder who quit my job to build a Reddit tool',
    subreddit: 'r/startups',
    created_at: '2024-01-14T09:15:00Z',
    upvotes: 2156,
    downvotes: 134,
    comments: 287,
    upvote_ratio: 0.94,
    engagement_rate: 13.3,
    reach: 21600,
    clicks: 1234,
    shares: 67,
    saved: 156,
    awards: 5,
    cost_per_engagement: 0.08,
    roi: 6.7
  }
]

// Sample traffic metrics (30 days)
export const sampleTrafficMetrics: TrafficMetrics[] = generateDates(30).map((date, index) => {
  const baseVisits = 150 + Math.sin(index / 7) * 50 + Math.random() * 100
  const basePageviews = baseVisits * (2.5 + Math.random() * 1.5)

  return {
    date,
    reddit_visits: Math.round(baseVisits),
    reddit_pageviews: Math.round(basePageviews),
    bounce_rate: Math.round((40 + Math.random() * 20) * 100) / 100,
    avg_session_duration: Math.round((120 + Math.random() * 180) * 100) / 100,
    pages_per_session: Math.round((2.1 + Math.random() * 1.4) * 100) / 100,
    new_users: Math.round(baseVisits * (0.6 + Math.random() * 0.2)),
    returning_users: Math.round(baseVisits * (0.2 + Math.random() * 0.2)),
    conversion_rate: Math.round((2 + Math.random() * 3) * 100) / 100,
    revenue: Math.round((baseVisits * 0.03 * 49.99 + Math.random() * 200) * 100) / 100,
    source_breakdown: {
      'r/entrepreneur': {
        visits: Math.round(baseVisits * 0.4),
        conversions: Math.round(baseVisits * 0.4 * 0.025),
        revenue: Math.round(baseVisits * 0.4 * 0.025 * 49.99 * 100) / 100
      },
      'r/marketing': {
        visits: Math.round(baseVisits * 0.3),
        conversions: Math.round(baseVisits * 0.3 * 0.02),
        revenue: Math.round(baseVisits * 0.3 * 0.02 * 49.99 * 100) / 100
      },
      'r/startups': {
        visits: Math.round(baseVisits * 0.3),
        conversions: Math.round(baseVisits * 0.3 * 0.035),
        revenue: Math.round(baseVisits * 0.3 * 0.035 * 49.99 * 100) / 100
      }
    }
  }
})

// Sample lead metrics (30 days)
export const sampleLeadMetrics: LeadMetrics[] = generateDates(30).map((date, index) => {
  const baseLeads = 8 + Math.sin(index / 7) * 3 + Math.random() * 6

  return {
    date,
    leads_discovered: Math.round(baseLeads),
    leads_contacted: Math.round(baseLeads * (0.6 + Math.random() * 0.2)),
    leads_qualified: Math.round(baseLeads * (0.3 + Math.random() * 0.15)),
    leads_converted: Math.round(baseLeads * (0.08 + Math.random() * 0.07)),
    avg_lead_score: Math.round((72 + Math.random() * 16) * 100) / 100,
    conversion_rate: Math.round((8 + Math.random() * 7) * 100) / 100,
    cost_per_lead: Math.round((15 + Math.random() * 20) * 100) / 100,
    revenue_per_lead: Math.round((45 + Math.random() * 30) * 100) / 100,
    lead_sources: {
      'r/entrepreneur': {
        count: Math.round(baseLeads * 0.4),
        quality_score: Math.round((78 + Math.random() * 12) * 100) / 100,
        conversion_rate: Math.round((12 + Math.random() * 8) * 100) / 100
      },
      'r/marketing': {
        count: Math.round(baseLeads * 0.35),
        quality_score: Math.round((74 + Math.random() * 10) * 100) / 100,
        conversion_rate: Math.round((9 + Math.random() * 6) * 100) / 100
      },
      'r/startups': {
        count: Math.round(baseLeads * 0.25),
        quality_score: Math.round((81 + Math.random() * 9) * 100) / 100,
        conversion_rate: Math.round((15 + Math.random() * 10) * 100) / 100
      }
    }
  }
})

// Sample subreddit performance
export const sampleSubredditPerformance: SubredditPerformance[] = [
  {
    subreddit: 'r/entrepreneur',
    posts_count: 28,
    total_upvotes: 8947,
    total_comments: 1234,
    avg_engagement_rate: 10.2,
    total_clicks: 3456,
    conversion_rate: 3.4,
    revenue: 5678.90,
    roi: 4.8,
    best_performing_post: {
      title: 'How we grew our SaaS to $50k MRR using Reddit marketing',
      upvotes: 1247,
      comments: 143,
      engagement_rate: 11.5
    },
    trend: 'up'
  },
  {
    subreddit: 'r/marketing',
    posts_count: 22,
    total_upvotes: 6743,
    total_comments: 892,
    avg_engagement_rate: 9.1,
    total_clicks: 2789,
    conversion_rate: 2.8,
    revenue: 3456.78,
    roi: 3.2,
    best_performing_post: {
      title: 'Free tool: Reddit analytics dashboard I built',
      upvotes: 892,
      comments: 89,
      engagement_rate: 9.8
    },
    trend: 'stable'
  },
  {
    subreddit: 'r/startups',
    posts_count: 19,
    total_upvotes: 9821,
    total_comments: 1567,
    avg_engagement_rate: 12.4,
    total_clicks: 4123,
    conversion_rate: 4.1,
    revenue: 7890.12,
    roi: 5.9,
    best_performing_post: {
      title: 'AMA: Bootstrapped founder who quit my job to build a Reddit tool',
      upvotes: 2156,
      comments: 287,
      engagement_rate: 13.3
    },
    trend: 'up'
  },
  {
    subreddit: 'r/saas',
    posts_count: 15,
    total_upvotes: 4532,
    total_comments: 678,
    avg_engagement_rate: 11.8,
    total_clicks: 1890,
    conversion_rate: 5.2,
    revenue: 4567.89,
    roi: 6.1,
    best_performing_post: {
      title: 'Building in public: Our Reddit marketing results after 6 months',
      upvotes: 743,
      comments: 94,
      engagement_rate: 12.6
    },
    trend: 'up'
  }
]

// Sample campaign metrics
export const sampleCampaignMetrics: CampaignMetrics[] = [
  {
    id: '1',
    name: 'Q1 Reddit Growth Campaign',
    start_date: '2024-01-01',
    end_date: '2024-03-31',
    status: 'active',
    budget: 5000,
    spend: 3247.89,
    posts_count: 84,
    total_reach: 125000,
    total_engagement: 12800,
    leads_generated: 287,
    conversions: 34,
    revenue: 16789.45,
    roi: 5.17,
    cpc: 0.25,
    cpl: 11.32,
    cpa: 95.57
  },
  {
    id: '2',
    name: 'SaaS Communities Outreach',
    start_date: '2024-01-15',
    end_date: '2024-02-15',
    status: 'completed',
    budget: 2000,
    spend: 1987.65,
    posts_count: 32,
    total_reach: 45000,
    total_engagement: 5600,
    leads_generated: 89,
    conversions: 12,
    revenue: 5934.78,
    roi: 2.99,
    cpc: 0.35,
    cpl: 22.33,
    cpa: 165.64
  }
]

// Sample conversion funnel
export const sampleConversionFunnel: ConversionFunnel[] = [
  { stage: 'Reddit Views', count: 125000, percentage: 100 },
  { stage: 'Post Clicks', count: 12500, percentage: 10, drop_off: 90 },
  { stage: 'Website Visits', count: 8750, percentage: 7, drop_off: 30 },
  { stage: 'Sign-ups', count: 1250, percentage: 1, drop_off: 85.7 },
  { stage: 'Qualified Leads', count: 425, percentage: 0.34, drop_off: 66 },
  { stage: 'Customers', count: 68, percentage: 0.054, drop_off: 84 }
]

// Analytics summary
export const sampleAnalyticsSummary: AnalyticsSummary = {
  period: {
    start: '2024-01-01',
    end: '2024-01-30',
    days: 30
  },
  reddit_metrics: {
    total_posts: 84,
    total_upvotes: 29043,
    total_comments: 4371,
    avg_engagement_rate: 10.9,
    best_performing_subreddit: 'r/startups',
    trending_posts: 12
  },
  traffic_metrics: {
    total_visits: 5247,
    total_pageviews: 13892,
    avg_bounce_rate: 48.7,
    avg_session_duration: 187.3,
    conversion_rate: 2.8,
    total_revenue: 12456.78
  },
  lead_metrics: {
    leads_discovered: 287,
    leads_contacted: 189,
    leads_converted: 34,
    avg_lead_score: 76.8,
    conversion_rate: 11.8,
    revenue_per_lead: 366.37
  },
  growth_metrics: {
    reddit_growth: 23.4,
    traffic_growth: 18.7,
    lead_growth: 31.2,
    revenue_growth: 28.9
  }
}

// Time series data for charts
export const generateTimeSeriesData = (days: number, baseValue: number, variance: number): TimeSeriesData[] => {
  return generateDates(days).map((date, index) => {
    const trend = Math.sin(index / 7) * variance * 0.3
    const noise = (Math.random() - 0.5) * variance
    const value = Math.round((baseValue + trend + noise) * 100) / 100
    const previousValue = index > 0 ? baseValue + Math.sin((index - 1) / 7) * variance * 0.3 : baseValue
    const change = index > 0 ? Math.round(((value - previousValue) / previousValue) * 10000) / 100 : 0

    return {
      date,
      value,
      change
    }
  })
}