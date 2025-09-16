export interface RedditUser {
  id: string
  username: string
  avatar_url?: string
  comment_karma: number
  link_karma: number
  account_created: string
  is_verified?: boolean
  subreddit_activity: string[]
}

export interface RedditPost {
  id: string
  title: string
  content: string
  author: string
  subreddit: string
  created_utc: string
  score: number
  num_comments: number
  url: string
  permalink: string
  upvote_ratio: number
  post_hint?: string
  flair_text?: string
  matched_keywords: string[]
}

export interface LeadScore {
  overall_score: number
  relevance_score: number
  intent_score: number
  engagement_score: number
  user_quality_score: number
  factors: {
    keyword_match_strength: number
    user_activity_level: number
    post_engagement: number
    subreddit_relevance: number
    timing_factor: number
  }
}

export interface AIResponseSuggestion {
  id: string
  response_type: 'helpful' | 'promotional' | 'educational' | 'question'
  content: string
  tone: 'professional' | 'casual' | 'friendly' | 'expert'
  confidence_score: number
  estimated_effectiveness: number
  key_points: string[]
  call_to_action?: string
}

export interface Lead {
  id: string
  user: RedditUser
  post: RedditPost
  lead_score: LeadScore
  status: 'new' | 'contacted' | 'qualified' | 'converted' | 'rejected'
  priority: 'high' | 'medium' | 'low'
  tags: string[]
  notes: string
  ai_suggestions: AIResponseSuggestion[]
  discovered_at: string
  last_updated: string
  contacted_at?: string
  converted_at?: string
}

export interface MonitoringRule {
  id: string
  name: string
  description: string
  subreddits: string[]
  keywords: {
    required: string[]
    optional: string[]
    negative: string[]
  }
  filters: {
    min_score?: number
    min_comments?: number
    max_age_hours?: number
    verified_users_only?: boolean
    exclude_self_posts?: boolean
  }
  ai_scoring_prompt: string
  is_active: boolean
  created_at: string
  last_run: string
  total_leads_found: number
}

export interface LeadFilters {
  status: string[]
  priority: string[]
  subreddits: string[]
  date_range: {
    start?: string
    end?: string
  }
  score_range: {
    min?: number
    max?: number
  }
  search: string
  sort_by: 'score' | 'date' | 'engagement' | 'relevance'
  sort_order: 'asc' | 'desc'
}

export interface LeadStats {
  total_leads: number
  new_leads: number
  contacted_leads: number
  qualified_leads: number
  converted_leads: number
  conversion_rate: number
  avg_lead_score: number
  top_subreddits: Array<{
    subreddit: string
    count: number
    avg_score: number
  }>
  leads_by_priority: {
    high: number
    medium: number
    low: number
  }
}

export interface ExportConfig {
  format: 'csv' | 'json' | 'xlsx'
  fields: string[]
  filters: LeadFilters
  include_ai_suggestions: boolean
  include_post_content: boolean
}