export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  plan: 'starter' | 'growth' | 'scale'
  createdAt: Date
  updatedAt: Date
}

export interface Community {
  id: string
  name: string
  displayName: string
  description: string
  members: number
  isActive: boolean
  lastActivity: Date
}

export interface Template {
  id: string
  title: string
  description: string
  content: string
  category: string
  tags: string[]
  upvotes: number
  isPublic: boolean
  authorId: string
  createdAt: Date
  updatedAt: Date
}

export interface Post {
  id: string
  title: string
  content: string
  communityName: string
  templateId?: string
  upvotes: number
  comments: number
  shares: number
  status: 'draft' | 'published' | 'scheduled'
  publishedAt?: Date
  scheduledFor?: Date
  authorId: string
  createdAt: Date
  updatedAt: Date
}

export interface Lead {
  id: string
  redditUsername: string
  email?: string
  source: 'post' | 'comment' | 'dm'
  status: 'new' | 'contacted' | 'qualified' | 'converted'
  communityName: string
  postId?: string
  notes: string
  score: number
  createdAt: Date
  updatedAt: Date
}

export interface Analytics {
  period: string
  impressions: number
  clicks: number
  upvotes: number
  comments: number
  shares: number
  leads: number
  conversions: number
  ctr: number
  conversionRate: number
  costPerLead: number
}

export interface ApiResponse<T> {
  data: T
  success: boolean
  message?: string
}

export interface RedditConfig {
  clientId: string
  clientSecret: string
  userAgent: string
  accessToken?: string
  refreshToken?: string
}

export interface RedditPost {
  id: string
  title: string
  selftext: string
  author: string
  subreddit: string
  created_utc: number
  score: number
  num_comments: number
  url: string
  permalink: string
  is_self: boolean
}

export interface RedditComment {
  id: string
  author: string
  body: string
  created_utc: number
  score: number
  permalink: string
  parent_id: string
}

export interface LeadOpportunity {
  id: string
  post: RedditPost
  relevanceScore: number
  engagementPotential: number
  keywords: string[]
  reason: string
  recommendedAction: 'comment' | 'dm' | 'post_reply'
  suggestedResponse?: string
}