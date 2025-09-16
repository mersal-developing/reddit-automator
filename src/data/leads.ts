import { Lead, MonitoringRule, LeadStats } from '@/types/lead'

export const sampleLeads: Lead[] = [
  {
    id: '1',
    user: {
      id: 'user_1',
      username: 'tech_startup_ceo',
      avatar_url: 'https://api.dicebear.com/7.x/personas/svg?seed=tech_startup_ceo',
      comment_karma: 15420,
      link_karma: 3200,
      account_created: '2020-03-15',
      is_verified: true,
      subreddit_activity: ['r/startups', 'r/entrepreneur', 'r/saas']
    },
    post: {
      id: 'post_1',
      title: 'Looking for tools to grow our Reddit presence - any recommendations?',
      content: 'We\'re a B2B SaaS startup and want to build a community on Reddit. Currently struggling with consistent posting and tracking engagement. What tools do you use for Reddit marketing? Budget is around $200/month.',
      author: 'tech_startup_ceo',
      subreddit: 'r/entrepreneur',
      created_utc: '2024-01-15T10:30:00Z',
      score: 47,
      num_comments: 23,
      url: 'https://reddit.com/r/entrepreneur/comments/abc123',
      permalink: '/r/entrepreneur/comments/abc123/looking_for_tools_to_grow_our_reddit_presence/',
      upvote_ratio: 0.89,
      flair_text: 'Marketing',
      matched_keywords: ['Reddit marketing', 'tools', 'SaaS', 'community building']
    },
    lead_score: {
      overall_score: 92,
      relevance_score: 95,
      intent_score: 88,
      engagement_score: 85,
      user_quality_score: 90,
      factors: {
        keyword_match_strength: 0.95,
        user_activity_level: 0.85,
        post_engagement: 0.82,
        subreddit_relevance: 0.90,
        timing_factor: 0.95
      }
    },
    status: 'new',
    priority: 'high',
    tags: ['saas', 'b2b', 'budget-confirmed', 'reddit-marketing'],
    notes: 'High-intent lead with confirmed budget. CEO of SaaS company.',
    ai_suggestions: [
      {
        id: 'suggestion_1',
        response_type: 'helpful',
        content: 'Hey! I completely understand the challenge of growing a Reddit presence for B2B SaaS. Based on your budget and needs, I\'d recommend checking out some dedicated Reddit management tools. We\'ve actually built something specifically for this - would love to share some insights on what works for SaaS companies on Reddit. Happy to chat more about strategies that have worked for similar companies.',
        tone: 'professional',
        confidence_score: 0.87,
        estimated_effectiveness: 0.84,
        key_points: [
          'Acknowledge their specific challenge',
          'Reference budget mentioned',
          'Offer value first',
          'Soft introduction to product'
        ],
        call_to_action: 'Would you like to see some case studies of SaaS companies succeeding on Reddit?'
      }
    ],
    discovered_at: '2024-01-15T10:35:00Z',
    last_updated: '2024-01-15T10:35:00Z'
  },
  {
    id: '2',
    user: {
      id: 'user_2',
      username: 'marketing_manager_sarah',
      avatar_url: 'https://api.dicebear.com/7.x/personas/svg?seed=marketing_manager_sarah',
      comment_karma: 8900,
      link_karma: 1200,
      account_created: '2021-07-20',
      is_verified: false,
      subreddit_activity: ['r/marketing', 'r/socialmedia', 'r/digitalmarketing']
    },
    post: {
      id: 'post_2',
      title: 'Reddit analytics - how do you track ROI from Reddit posts?',
      content: 'Our team is investing more time in Reddit but we\'re struggling to measure success. We post in relevant communities but have no idea if it\'s driving traffic or conversions. How do you track Reddit ROI? What metrics matter most?',
      author: 'marketing_manager_sarah',
      subreddit: 'r/marketing',
      created_utc: '2024-01-14T14:20:00Z',
      score: 34,
      num_comments: 18,
      url: 'https://reddit.com/r/marketing/comments/def456',
      permalink: '/r/marketing/comments/def456/reddit_analytics_how_do_you_track_roi/',
      upvote_ratio: 0.91,
      flair_text: 'Analytics',
      matched_keywords: ['Reddit analytics', 'ROI', 'track', 'metrics']
    },
    lead_score: {
      overall_score: 78,
      relevance_score: 85,
      intent_score: 75,
      engagement_score: 70,
      user_quality_score: 80,
      factors: {
        keyword_match_strength: 0.88,
        user_activity_level: 0.75,
        post_engagement: 0.68,
        subreddit_relevance: 0.95,
        timing_factor: 0.85
      }
    },
    status: 'new',
    priority: 'medium',
    tags: ['analytics', 'roi-tracking', 'marketing-team'],
    notes: 'Marketing manager looking for analytics solution.',
    ai_suggestions: [
      {
        id: 'suggestion_2',
        response_type: 'educational',
        content: 'Great question! Reddit ROI can be tricky to track, but here are the key metrics we\'ve found most valuable: 1) Traffic attribution (UTM parameters), 2) Brand mention tracking, 3) Lead generation from comments, 4) Community engagement rates. The challenge is connecting Reddit activity to actual conversions. We\'ve developed some frameworks for this - would be happy to share what we\'ve learned.',
        tone: 'expert',
        confidence_score: 0.82,
        estimated_effectiveness: 0.79,
        key_points: [
          'Provide immediate value with metrics',
          'Address their specific pain point',
          'Demonstrate expertise',
          'Offer to share more knowledge'
        ],
        call_to_action: 'Want to see a framework we use to track Reddit conversions?'
      }
    ],
    discovered_at: '2024-01-14T14:25:00Z',
    last_updated: '2024-01-14T14:25:00Z'
  },
  {
    id: '3',
    user: {
      id: 'user_3',
      username: 'agency_owner_mike',
      avatar_url: 'https://api.dicebear.com/7.x/personas/svg?seed=agency_owner_mike',
      comment_karma: 22100,
      link_karma: 5400,
      account_created: '2019-11-08',
      is_verified: true,
      subreddit_activity: ['r/marketing', 'r/entrepreneur', 'r/smallbusiness', 'r/agency']
    },
    post: {
      id: 'post_3',
      title: 'Client wants Reddit in their social strategy - need advice',
      content: 'Digital agency here. Client in the SaaS space wants to add Reddit to their social media mix. They\'ve heard it can drive quality leads but we don\'t have experience with Reddit marketing. Looking for tools, best practices, or even outsourcing options. Client has serious budget for this.',
      author: 'agency_owner_mike',
      subreddit: 'r/marketing',
      created_utc: '2024-01-13T16:45:00Z',
      score: 56,
      num_comments: 31,
      url: 'https://reddit.com/r/marketing/comments/ghi789',
      permalink: '/r/marketing/comments/ghi789/client_wants_reddit_in_their_social_strategy/',
      upvote_ratio: 0.87,
      flair_text: 'Strategy',
      matched_keywords: ['Reddit marketing', 'SaaS', 'tools', 'outsourcing', 'budget']
    },
    lead_score: {
      overall_score: 89,
      relevance_score: 92,
      intent_score: 85,
      engagement_score: 88,
      user_quality_score: 95,
      factors: {
        keyword_match_strength: 0.92,
        user_activity_level: 0.95,
        post_engagement: 0.85,
        subreddit_relevance: 0.90,
        timing_factor: 0.80
      }
    },
    status: 'contacted',
    priority: 'high',
    tags: ['agency', 'saas-client', 'high-budget', 'outsourcing'],
    notes: 'Agency with SaaS client. High budget potential. Already contacted via DM.',
    ai_suggestions: [
      {
        id: 'suggestion_3',
        response_type: 'promotional',
        content: 'Hey Mike! Agency owner here too - Reddit can be incredibly effective for SaaS clients when done right. The key is authentic community engagement rather than traditional social media approaches. We actually specialize in Reddit growth for SaaS companies and work with several agencies as white-label partners. Would love to chat about how we could support your client\'s Reddit strategy.',
        tone: 'professional',
        confidence_score: 0.91,
        estimated_effectiveness: 0.88,
        key_points: [
          'Peer-to-peer connection (agency to agency)',
          'Validate Reddit effectiveness for SaaS',
          'Offer white-label partnership',
          'Professional tone for B2B'
        ],
        call_to_action: 'Open to a quick call to discuss partnership opportunities?'
      }
    ],
    discovered_at: '2024-01-13T16:50:00Z',
    last_updated: '2024-01-13T17:30:00Z',
    contacted_at: '2024-01-13T17:30:00Z'
  },
  {
    id: '4',
    user: {
      id: 'user_4',
      username: 'founder_jenny',
      avatar_url: 'https://api.dicebear.com/7.x/personas/svg?seed=founder_jenny',
      comment_karma: 3400,
      link_karma: 890,
      account_created: '2022-09-12',
      is_verified: false,
      subreddit_activity: ['r/startups', 'r/entrepreneur', 'r/wantrepreneur']
    },
    post: {
      id: 'post_4',
      title: 'How to find your first customers on Reddit without being spammy?',
      content: 'Bootstrapped founder here. Built a productivity tool for remote teams but struggling to find initial users. I see other founders succeeding on Reddit but I don\'t want to be that person who just drops links everywhere. What\'s the right way to approach Reddit for customer acquisition?',
      author: 'founder_jenny',
      subreddit: 'r/startups',
      created_utc: '2024-01-12T09:15:00Z',
      score: 28,
      num_comments: 15,
      url: 'https://reddit.com/r/startups/comments/jkl012',
      permalink: '/r/startups/comments/jkl012/how_to_find_your_first_customers_on_reddit/',
      upvote_ratio: 0.93,
      flair_text: 'Customer Acquisition',
      matched_keywords: ['Reddit', 'customer acquisition', 'founder', 'users']
    },
    lead_score: {
      overall_score: 71,
      relevance_score: 80,
      intent_score: 70,
      engagement_score: 65,
      user_quality_score: 75,
      factors: {
        keyword_match_strength: 0.80,
        user_activity_level: 0.65,
        post_engagement: 0.60,
        subreddit_relevance: 0.85,
        timing_factor: 0.75
      }
    },
    status: 'qualified',
    priority: 'medium',
    tags: ['bootstrapped', 'productivity-tool', 'early-stage'],
    notes: 'Bootstrapped founder, likely limited budget but high intent.',
    ai_suggestions: [
      {
        id: 'suggestion_4',
        response_type: 'helpful',
        content: 'Fellow founder here! You\'re absolutely right to avoid being spammy - authentic engagement is key on Reddit. The best approach is to provide genuine value first: answer questions in your target communities, share insights from your journey, help solve problems. Only mention your product when it naturally fits. I\'ve seen this work really well for productivity tools. Happy to share some specific strategies that have worked.',
        tone: 'friendly',
        confidence_score: 0.78,
        estimated_effectiveness: 0.75,
        key_points: [
          'Founder-to-founder connection',
          'Validate their authentic approach',
          'Give actionable advice',
          'Mention product category relevance'
        ],
        call_to_action: 'Would you like to see some examples of founder success stories on Reddit?'
      }
    ],
    discovered_at: '2024-01-12T09:20:00Z',
    last_updated: '2024-01-12T11:45:00Z'
  },
  {
    id: '5',
    user: {
      id: 'user_5',
      username: 'growth_hacker_alex',
      avatar_url: 'https://api.dicebear.com/7.x/personas/svg?seed=growth_hacker_alex',
      comment_karma: 18700,
      link_karma: 4200,
      account_created: '2020-01-30',
      is_verified: true,
      subreddit_activity: ['r/growthhacking', 'r/marketing', 'r/startups']
    },
    post: {
      id: 'post_5',
      title: 'Reddit growth hacks that actually work in 2024?',
      content: 'Running growth for a fintech startup. We\'ve tried the usual channels but Reddit seems like untapped potential. Looking for actual tactics that work - not the obvious "provide value" advice. What specific Reddit growth strategies are working right now? Automation tools? Content strategies?',
      author: 'growth_hacker_alex',
      subreddit: 'r/growthhacking',
      created_utc: '2024-01-11T13:30:00Z',
      score: 42,
      num_comments: 27,
      url: 'https://reddit.com/r/growthhacking/comments/mno345',
      permalink: '/r/growthhacking/comments/mno345/reddit_growth_hacks_that_actually_work/',
      upvote_ratio: 0.88,
      flair_text: 'Reddit',
      matched_keywords: ['Reddit growth', 'tactics', 'automation tools', 'strategies']
    },
    lead_score: {
      overall_score: 85,
      relevance_score: 90,
      intent_score: 82,
      engagement_score: 80,
      user_quality_score: 88,
      factors: {
        keyword_match_strength: 0.90,
        user_activity_level: 0.88,
        post_engagement: 0.78,
        subreddit_relevance: 0.95,
        timing_factor: 0.70
      }
    },
    status: 'new',
    priority: 'high',
    tags: ['fintech', 'growth-hacker', 'automation-interested'],
    notes: 'Growth professional looking for advanced tactics and automation.',
    ai_suggestions: [
      {
        id: 'suggestion_5',
        response_type: 'expert',
        content: 'Growth hacker here! You\'re right that most Reddit advice is too generic. For fintech specifically, here are some advanced tactics that work: 1) Automated keyword monitoring across financial subreddits, 2) Persona-based engagement strategies, 3) Timing optimization based on subreddit analytics, 4) Response templating for common questions. We\'ve built some tools specifically for this - would love to share what we\'ve learned from other fintech growth teams.',
        tone: 'expert',
        confidence_score: 0.89,
        estimated_effectiveness: 0.86,
        key_points: [
          'Peer-to-peer expert connection',
          'Provide specific advanced tactics',
          'Industry-relevant examples (fintech)',
          'Mention tools and automation'
        ],
        call_to_action: 'Want to see some fintech Reddit case studies and the tools we used?'
      }
    ],
    discovered_at: '2024-01-11T13:35:00Z',
    last_updated: '2024-01-11T13:35:00Z'
  }
]

export const sampleMonitoringRules: MonitoringRule[] = [
  {
    id: 'rule_1',
    name: 'SaaS Marketing Tools',
    description: 'Monitor for SaaS companies looking for marketing and growth tools',
    subreddits: ['r/saas', 'r/entrepreneur', 'r/startups', 'r/marketing'],
    keywords: {
      required: ['marketing', 'tool', 'growth'],
      optional: ['reddit', 'social media', 'automation', 'saas'],
      negative: ['free', 'cheap', 'budget: $0']
    },
    filters: {
      min_score: 5,
      min_comments: 3,
      max_age_hours: 48,
      verified_users_only: false,
      exclude_self_posts: false
    },
    ai_scoring_prompt: 'Score this Reddit post for lead potential. Consider: budget mentions, company size, urgency, specific needs mentioned, and user quality.',
    is_active: true,
    created_at: '2024-01-01T00:00:00Z',
    last_run: '2024-01-15T10:00:00Z',
    total_leads_found: 47
  },
  {
    id: 'rule_2',
    name: 'Reddit Analytics & ROI',
    description: 'Find businesses struggling with Reddit measurement and analytics',
    subreddits: ['r/marketing', 'r/digitalmarketing', 'r/analytics'],
    keywords: {
      required: ['reddit', 'analytics', 'roi', 'track'],
      optional: ['measure', 'conversion', 'attribution', 'metrics'],
      negative: ['free solution', 'diy']
    },
    filters: {
      min_score: 10,
      min_comments: 5,
      max_age_hours: 72,
      verified_users_only: false,
      exclude_self_posts: true
    },
    ai_scoring_prompt: 'Evaluate this post for lead quality. Look for: pain points around measurement, business context, team size, and technical sophistication.',
    is_active: true,
    created_at: '2024-01-01T00:00:00Z',
    last_run: '2024-01-15T09:30:00Z',
    total_leads_found: 23
  }
]

export const sampleLeadStats: LeadStats = {
  total_leads: 127,
  new_leads: 23,
  contacted_leads: 45,
  qualified_leads: 31,
  converted_leads: 8,
  conversion_rate: 6.3,
  avg_lead_score: 76.8,
  top_subreddits: [
    { subreddit: 'r/entrepreneur', count: 34, avg_score: 82.1 },
    { subreddit: 'r/marketing', count: 28, avg_score: 79.3 },
    { subreddit: 'r/startups', count: 25, avg_score: 74.8 },
    { subreddit: 'r/saas', count: 18, avg_score: 85.2 },
    { subreddit: 'r/growthhacking', count: 12, avg_score: 81.7 }
  ],
  leads_by_priority: {
    high: 38,
    medium: 67,
    low: 22
  }
}