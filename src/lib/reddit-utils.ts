import { RedditPost, RedditComment, RedditUser } from './reddit';

export interface LeadOpportunity {
  id: string;
  post: RedditPost;
  relevanceScore: number;
  engagementPotential: number;
  keywords: string[];
  reason: string;
  recommendedAction: 'comment' | 'dm' | 'post_reply';
  suggestedResponse?: string;
}

export interface RedditAnalytics {
  totalPosts: number;
  totalComments: number;
  avgScore: number;
  topSubreddits: { name: string; count: number }[];
  engagementRate: number;
  bestPostingTimes: { hour: number; avgScore: number }[];
  topKeywords: { keyword: string; frequency: number }[];
}

export class RedditGrowthUtils {
  static analyzeLeadOpportunities(
    posts: RedditPost[],
    keywords: string[],
    targetIndustry?: string
  ): LeadOpportunity[] {
    const opportunities: LeadOpportunity[] = [];

    for (const post of posts) {
      const relevanceScore = this.calculateRelevanceScore(post, keywords, targetIndustry);

      if (relevanceScore > 0.6) {
        const engagementPotential = this.calculateEngagementPotential(post);
        const matchedKeywords = this.findMatchingKeywords(post, keywords);

        opportunities.push({
          id: post.id,
          post,
          relevanceScore,
          engagementPotential,
          keywords: matchedKeywords,
          reason: this.generateReasonForOpportunity(post, matchedKeywords, relevanceScore),
          recommendedAction: this.suggestAction(post, relevanceScore, engagementPotential),
          suggestedResponse: this.generateSuggestedResponse(post, targetIndustry),
        });
      }
    }

    return opportunities.sort((a, b) =>
      (b.relevanceScore * b.engagementPotential) - (a.relevanceScore * a.engagementPotential)
    );
  }

  private static calculateRelevanceScore(
    post: RedditPost,
    keywords: string[],
    targetIndustry?: string
  ): number {
    let score = 0;
    const content = `${post.title} ${post.selftext}`.toLowerCase();

    // Keyword matching
    for (const keyword of keywords) {
      if (content.includes(keyword.toLowerCase())) {
        score += 0.3;
      }
    }

    // Industry relevance
    if (targetIndustry && content.includes(targetIndustry.toLowerCase())) {
      score += 0.2;
    }

    // Question detection (higher value for help-seeking posts)
    const questionIndicators = ['?', 'help', 'how to', 'need advice', 'looking for', 'recommend'];
    for (const indicator of questionIndicators) {
      if (content.includes(indicator)) {
        score += 0.15;
        break;
      }
    }

    // Problem/pain point detection
    const painPoints = ['problem', 'issue', 'struggling', 'difficult', 'challenge', 'frustrated'];
    for (const pain of painPoints) {
      if (content.includes(pain)) {
        score += 0.2;
        break;
      }
    }

    return Math.min(score, 1);
  }

  private static calculateEngagementPotential(post: RedditPost): number {
    const hoursSincePost = (Date.now() / 1000 - post.created_utc) / 3600;

    // Fresh posts have higher engagement potential
    const freshnessFactor = hoursSincePost < 2 ? 1 : hoursSincePost < 12 ? 0.8 : 0.5;

    // Active discussions have higher potential
    const commentRatio = post.num_comments / Math.max(post.score, 1);
    const activityFactor = Math.min(commentRatio * 0.5 + 0.5, 1);

    // Subreddit size factor (medium-sized subreddits often have better engagement)
    const sizeScore = post.score > 0 ? Math.min(post.score / 100, 1) : 0.1;

    return (freshnessFactor * 0.4 + activityFactor * 0.3 + sizeScore * 0.3);
  }

  private static findMatchingKeywords(post: RedditPost, keywords: string[]): string[] {
    const content = `${post.title} ${post.selftext}`.toLowerCase();
    return keywords.filter(keyword => content.includes(keyword.toLowerCase()));
  }

  private static generateReasonForOpportunity(
    post: RedditPost,
    keywords: string[],
    relevanceScore: number
  ): string {
    const reasons = [];

    if (keywords.length > 0) {
      reasons.push(`Mentions relevant keywords: ${keywords.join(', ')}`);
    }

    if (post.selftext.includes('?')) {
      reasons.push('User is asking for help/advice');
    }

    if (relevanceScore > 0.8) {
      reasons.push('High relevance to your target market');
    }

    const hoursSincePost = (Date.now() / 1000 - post.created_utc) / 3600;
    if (hoursSincePost < 2) {
      reasons.push('Recent post with good timing for engagement');
    }

    return reasons.join('. ');
  }

  private static suggestAction(
    post: RedditPost,
    relevanceScore: number,
    engagementPotential: number
  ): 'comment' | 'dm' | 'post_reply' {
    if (relevanceScore > 0.8 && engagementPotential > 0.7) {
      return 'comment';
    } else if (relevanceScore > 0.7) {
      return 'post_reply';
    } else {
      return 'dm';
    }
  }

  private static generateSuggestedResponse(post: RedditPost, targetIndustry?: string): string {
    const templates = [
      "I've dealt with similar challenges. Would be happy to share some insights if you're interested.",
      "This is a common issue in the industry. I've seen some effective approaches that might help.",
      "Great question! I've had experience with this and might be able to point you in the right direction.",
      "I work in this space and have seen this problem before. Feel free to reach out if you'd like to discuss solutions.",
    ];

    return templates[Math.floor(Math.random() * templates.length)];
  }

  static generateContentIdeas(posts: RedditPost[], subreddit: string): string[] {
    const ideas: string[] = [];
    const commonTopics = this.extractCommonTopics(posts);

    for (const topic of commonTopics) {
      ideas.push(`"How to solve ${topic} - A comprehensive guide"`);
      ideas.push(`"Common mistakes when dealing with ${topic}"`);
      ideas.push(`"My experience with ${topic} - What worked and what didn't"`);
    }

    return ideas.slice(0, 10);
  }

  private static extractCommonTopics(posts: RedditPost[]): string[] {
    const wordFreq: { [key: string]: number } = {};

    for (const post of posts) {
      const words = post.title.toLowerCase()
        .split(/\s+/)
        .filter(word => word.length > 3 && !this.isStopWord(word));

      for (const word of words) {
        wordFreq[word] = (wordFreq[word] || 0) + 1;
      }
    }

    return Object.entries(wordFreq)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 10)
      .map(([word]) => word);
  }

  private static isStopWord(word: string): boolean {
    const stopWords = ['the', 'and', 'for', 'are', 'but', 'not', 'you', 'all', 'can', 'had', 'her', 'was', 'one', 'our', 'out', 'day', 'get', 'has', 'him', 'his', 'how', 'its', 'may', 'new', 'now', 'old', 'see', 'two', 'who', 'boy', 'did', 'has', 'let', 'put', 'say', 'she', 'too', 'use'];
    return stopWords.includes(word);
  }

  static analyzeSubredditGrowth(posts: RedditPost[]): RedditAnalytics {
    const subredditCounts: { [key: string]: number } = {};
    const hourlyScores: { [key: number]: number[] } = {};
    const keywords: { [key: string]: number } = {};

    let totalScore = 0;

    for (const post of posts) {
      subredditCounts[post.subreddit] = (subredditCounts[post.subreddit] || 0) + 1;
      totalScore += post.score;

      const hour = new Date(post.created_utc * 1000).getHours();
      if (!hourlyScores[hour]) hourlyScores[hour] = [];
      hourlyScores[hour].push(post.score);

      // Extract keywords from title
      const words = post.title.toLowerCase().split(/\s+/)
        .filter(word => word.length > 3 && !this.isStopWord(word));

      for (const word of words) {
        keywords[word] = (keywords[word] || 0) + 1;
      }
    }

    const topSubreddits = Object.entries(subredditCounts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 10)
      .map(([name, count]) => ({ name, count }));

    const bestPostingTimes = Object.entries(hourlyScores)
      .map(([hour, scores]) => ({
        hour: parseInt(hour),
        avgScore: scores.reduce((a, b) => a + b, 0) / scores.length
      }))
      .sort((a, b) => b.avgScore - a.avgScore);

    const topKeywords = Object.entries(keywords)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 20)
      .map(([keyword, frequency]) => ({ keyword, frequency }));

    return {
      totalPosts: posts.length,
      totalComments: posts.reduce((sum, post) => sum + post.num_comments, 0),
      avgScore: posts.length > 0 ? totalScore / posts.length : 0,
      topSubreddits,
      engagementRate: posts.length > 0 ?
        posts.reduce((sum, post) => sum + post.num_comments, 0) / posts.length : 0,
      bestPostingTimes,
      topKeywords,
    };
  }

  static findOptimalPostingTimes(posts: RedditPost[]): { hour: number; score: number }[] {
    const hourlyData: { [hour: number]: { scores: number[]; count: number } } = {};

    for (const post of posts) {
      const hour = new Date(post.created_utc * 1000).getHours();
      if (!hourlyData[hour]) {
        hourlyData[hour] = { scores: [], count: 0 };
      }
      hourlyData[hour].scores.push(post.score);
      hourlyData[hour].count++;
    }

    return Object.entries(hourlyData)
      .map(([hour, data]) => ({
        hour: parseInt(hour),
        score: data.scores.reduce((a, b) => a + b, 0) / data.scores.length,
      }))
      .sort((a, b) => b.score - a.score);
  }

  static trackCompetitors(posts: RedditPost[], competitorKeywords: string[]): RedditPost[] {
    return posts.filter(post => {
      const content = `${post.title} ${post.selftext}`.toLowerCase();
      return competitorKeywords.some(keyword =>
        content.includes(keyword.toLowerCase())
      );
    });
  }

  static generateEngagementReport(comments: RedditComment[]): {
    avgResponseTime: number;
    sentimentScore: number;
    topUsers: { username: string; interactions: number }[];
  } {
    const userInteractions: { [username: string]: number } = {};
    let totalSentiment = 0;

    for (const comment of comments) {
      userInteractions[comment.author] = (userInteractions[comment.author] || 0) + 1;

      // Simple sentiment analysis based on score
      totalSentiment += comment.score > 0 ? 1 : comment.score < 0 ? -1 : 0;
    }

    const topUsers = Object.entries(userInteractions)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 10)
      .map(([username, interactions]) => ({ username, interactions }));

    return {
      avgResponseTime: 0, // Would need more data to calculate
      sentimentScore: comments.length > 0 ? totalSentiment / comments.length : 0,
      topUsers,
    };
  }
}