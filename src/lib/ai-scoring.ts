import { RedditPost, RedditUser, LeadScore, AIResponseSuggestion } from '@/types/lead'

// Mock AI scoring service - In real implementation, this would call OpenAI or similar
export class AILeadScoringService {
  private static instance: AILeadScoringService

  static getInstance(): AILeadScoringService {
    if (!this.instance) {
      this.instance = new AILeadScoringService()
    }
    return this.instance
  }

  async scoreLead(post: RedditPost, user: RedditUser, prompt: string): Promise<LeadScore> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500))

    // Calculate scores based on various factors
    const keywordScore = this.calculateKeywordScore(post)
    const userQualityScore = this.calculateUserQualityScore(user)
    const engagementScore = this.calculateEngagementScore(post)
    const intentScore = this.calculateIntentScore(post)
    const relevanceScore = this.calculateRelevanceScore(post)

    const factors = {
      keyword_match_strength: keywordScore,
      user_activity_level: userQualityScore,
      post_engagement: engagementScore,
      subreddit_relevance: relevanceScore,
      timing_factor: this.calculateTimingFactor(post)
    }

    // Weighted overall score
    const overall_score = Math.round(
      (relevanceScore * 0.25) +
      (intentScore * 0.25) +
      (engagementScore * 0.2) +
      (userQualityScore * 0.2) +
      (factors.timing_factor * 0.1)
    )

    return {
      overall_score,
      relevance_score: Math.round(relevanceScore * 100),
      intent_score: Math.round(intentScore * 100),
      engagement_score: Math.round(engagementScore * 100),
      user_quality_score: Math.round(userQualityScore * 100),
      factors
    }
  }

  async generateResponseSuggestions(post: RedditPost, user: RedditUser): Promise<AIResponseSuggestion[]> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800))

    const suggestions: AIResponseSuggestion[] = []

    // Generate helpful response
    if (post.content.toLowerCase().includes('looking for') || post.content.toLowerCase().includes('need help')) {
      suggestions.push({
        id: `helpful_${Date.now()}`,
        response_type: 'helpful',
        content: this.generateHelpfulResponse(post, user),
        tone: 'professional',
        confidence_score: 0.85,
        estimated_effectiveness: 0.82,
        key_points: [
          'Address specific pain point mentioned',
          'Provide immediate value',
          'Build credibility with experience',
          'Soft introduction to solution'
        ],
        call_to_action: 'Would you like to see how other companies have solved this?'
      })
    }

    // Generate educational response
    if (post.content.toLowerCase().includes('how to') || post.content.toLowerCase().includes('best practices')) {
      suggestions.push({
        id: `educational_${Date.now()}`,
        response_type: 'educational',
        content: this.generateEducationalResponse(post, user),
        tone: 'expert',
        confidence_score: 0.88,
        estimated_effectiveness: 0.79,
        key_points: [
          'Share actionable insights',
          'Demonstrate deep expertise',
          'Reference industry best practices',
          'Offer additional resources'
        ],
        call_to_action: 'Happy to share more detailed strategies if helpful!'
      })
    }

    // Generate promotional response (only for high-intent posts)
    const intentKeywords = ['budget', 'looking for tools', 'need solution', 'recommendations']
    if (intentKeywords.some(keyword => post.content.toLowerCase().includes(keyword))) {
      suggestions.push({
        id: `promotional_${Date.now()}`,
        response_type: 'promotional',
        content: this.generatePromotionalResponse(post, user),
        tone: 'professional',
        confidence_score: 0.75,
        estimated_effectiveness: 0.71,
        key_points: [
          'Acknowledge their specific needs',
          'Position solution as perfect fit',
          'Mention relevant experience',
          'Offer next steps'
        ],
        call_to_action: 'Would you like to see a quick demo of how this works?'
      })
    }

    return suggestions
  }

  private calculateKeywordScore(post: RedditPost): number {
    const highValueKeywords = ['budget', 'tool', 'solution', 'help', 'looking for', 'recommend']
    const content = (post.title + ' ' + post.content).toLowerCase()

    let score = 0
    highValueKeywords.forEach(keyword => {
      if (content.includes(keyword)) {
        score += 0.15
      }
    })

    return Math.min(score, 1)
  }

  private calculateUserQualityScore(user: RedditUser): number {
    let score = 0.5 // Base score

    // Karma scoring
    const totalKarma = user.comment_karma + user.link_karma
    if (totalKarma > 10000) score += 0.3
    else if (totalKarma > 1000) score += 0.2
    else if (totalKarma > 100) score += 0.1

    // Account age (assuming created date is a string)
    const accountAge = new Date().getTime() - new Date(user.account_created).getTime()
    const daysOld = accountAge / (1000 * 60 * 60 * 24)
    if (daysOld > 365) score += 0.1
    else if (daysOld > 90) score += 0.05

    // Verified users
    if (user.is_verified) score += 0.1

    return Math.min(score, 1)
  }

  private calculateEngagementScore(post: RedditPost): number {
    let score = 0.5 // Base score

    // Score based engagement
    if (post.score > 50) score += 0.3
    else if (post.score > 10) score += 0.2
    else if (post.score > 5) score += 0.1

    // Comments engagement
    if (post.num_comments > 20) score += 0.2
    else if (post.num_comments > 5) score += 0.1

    return Math.min(score, 1)
  }

  private calculateIntentScore(post: RedditPost): number {
    const highIntentPhrases = [
      'looking for', 'need help', 'recommendations', 'budget', 'willing to pay',
      'any suggestions', 'what do you use', 'best tool', 'help me choose'
    ]

    const content = (post.title + ' ' + post.content).toLowerCase()
    let intentScore = 0.3 // Base score

    highIntentPhrases.forEach(phrase => {
      if (content.includes(phrase)) {
        intentScore += 0.15
      }
    })

    return Math.min(intentScore, 1)
  }

  private calculateRelevanceScore(post: RedditPost): number {
    const relevantSubreddits = ['entrepreneur', 'startups', 'marketing', 'saas', 'business']
    let relevanceScore = 0.4 // Base score

    relevantSubreddits.forEach(sub => {
      if (post.subreddit.toLowerCase().includes(sub)) {
        relevanceScore += 0.15
      }
    })

    return Math.min(relevanceScore, 1)
  }

  private calculateTimingFactor(post: RedditPost): number {
    const postTime = new Date(post.created_utc)
    const now = new Date()
    const hoursOld = (now.getTime() - postTime.getTime()) / (1000 * 60 * 60)

    // Posts are most valuable when fresh
    if (hoursOld < 4) return 1
    if (hoursOld < 12) return 0.8
    if (hoursOld < 24) return 0.6
    if (hoursOld < 48) return 0.4
    return 0.2
  }

  private generateHelpfulResponse(post: RedditPost, user: RedditUser): string {
    const templates = [
      `Hi ${user.username}! I completely understand this challenge. Based on what you've described, here are a few approaches that have worked well for similar situations...`,
      `Great question! This is something many people in ${post.subreddit} struggle with. From my experience working with similar cases...`,
      `Hey there! I've helped several companies tackle exactly this problem. The key things I've found that work are...`
    ]

    return templates[Math.floor(Math.random() * templates.length)]
  }

  private generateEducationalResponse(post: RedditPost, user: RedditUser): string {
    const templates = [
      `This is a great question that comes up frequently. Here's the framework I recommend based on industry best practices:`,
      `I've studied this extensively and here are the key principles that successful companies follow:`,
      `From analyzing hundreds of similar cases, here's what consistently works:`
    ]

    return templates[Math.floor(Math.random() * templates.length)]
  }

  private generatePromotionalResponse(post: RedditPost, user: RedditUser): string {
    const templates = [
      `This is exactly the problem we built our platform to solve. Based on your requirements, it sounds like our solution could be a great fit...`,
      `We've worked with many companies facing similar challenges. Our tool specifically addresses the issues you mentioned...`,
      `Your situation is very similar to other clients we've helped. We've developed a solution that handles exactly what you're describing...`
    ]

    return templates[Math.floor(Math.random() * templates.length)]
  }
}

// Export singleton instance
export const aiScoringService = AILeadScoringService.getInstance()