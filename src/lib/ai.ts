import OpenAI from 'openai';
import { RedditPost, RedditComment } from './reddit';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export interface ContentGenerationRequest {
  type: 'post' | 'comment' | 'reply';
  subreddit: string;
  topic?: string;
  tone?: 'professional' | 'casual' | 'helpful' | 'enthusiastic';
  targetAudience?: string;
  keywords?: string[];
  context?: string;
  originalPost?: RedditPost;
}

export interface LeadScoringRequest {
  post: RedditPost;
  businessDescription: string;
  targetKeywords: string[];
  industry: string;
}

export interface ContentOptimizationRequest {
  content: string;
  subreddit: string;
  purpose: 'engagement' | 'lead_generation' | 'brand_awareness';
}

export class AIService {
  static async generateContent(request: ContentGenerationRequest): Promise<string> {
    const { type, subreddit, topic, tone = 'helpful', targetAudience, keywords, context, originalPost } = request;

    let prompt = '';

    switch (type) {
      case 'post':
        prompt = this.buildPostPrompt(subreddit, topic, tone, targetAudience, keywords);
        break;
      case 'comment':
        prompt = this.buildCommentPrompt(subreddit, originalPost!, tone, context);
        break;
      case 'reply':
        prompt = this.buildReplyPrompt(subreddit, originalPost!, tone, context);
        break;
    }

    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: 'You are an expert Reddit content creator who understands community guidelines, engagement strategies, and authentic communication. Always create content that provides genuine value and follows Reddit best practices.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 1000,
        temperature: 0.7,
      });

      return response.choices[0]?.message?.content || 'Failed to generate content';
    } catch (error) {
      console.error('OpenAI API error:', error);
      throw new Error('Failed to generate AI content');
    }
  }

  private static buildPostPrompt(
    subreddit: string,
    topic?: string,
    tone?: string,
    targetAudience?: string,
    keywords?: string[]
  ): string {
    return `Create an engaging Reddit post for r/${subreddit} with the following requirements:

Topic: ${topic || 'General discussion relevant to the community'}
Tone: ${tone}
Target Audience: ${targetAudience || 'Community members'}
Keywords to include: ${keywords?.join(', ') || 'None specified'}

Guidelines:
- Follow r/${subreddit} community rules and culture
- Create a compelling title that encourages engagement
- Provide genuine value to the community
- Include a clear call-to-action or discussion starter
- Be authentic and avoid overly promotional language
- Structure: Title, body text, and any relevant questions for discussion

Format your response as:
**Title:** [Title here]

**Body:**
[Body content here]

**Discussion Questions:**
[2-3 questions to encourage engagement]`;
  }

  private static buildCommentPrompt(
    subreddit: string,
    post: RedditPost,
    tone?: string,
    context?: string
  ): string {
    return `Create a thoughtful comment for this Reddit post in r/${subreddit}:

**Original Post:**
Title: ${post.title}
Content: ${post.selftext}

**Additional Context:** ${context || 'None'}
**Tone:** ${tone}

Guidelines:
- Add genuine value to the discussion
- Be helpful and informative
- Show expertise without being promotional
- Ask follow-up questions if appropriate
- Be respectful and follow community guidelines
- Keep it concise but substantive (2-4 sentences ideal)

Create a comment that naturally contributes to the conversation:`;
  }

  private static buildReplyPrompt(
    subreddit: string,
    post: RedditPost,
    tone?: string,
    context?: string
  ): string {
    return `Create a helpful reply to this Reddit post in r/${subreddit}:

**Original Post:**
Title: ${post.title}
Content: ${post.selftext}

**Context for your reply:** ${context || 'General helpful response'}
**Tone:** ${tone}

Guidelines:
- Directly address the original poster's question or concern
- Provide actionable advice or insights
- Be supportive and encouraging
- Share relevant experience if applicable
- Avoid being overly promotional
- End with an offer to help further if appropriate

Create a reply that genuinely helps the original poster:`;
  }

  static async scoreLeadOpportunity(request: LeadScoringRequest): Promise<{
    score: number;
    reasoning: string;
    actionRecommendation: string;
    suggestedResponse: string;
  }> {
    const { post, businessDescription, targetKeywords, industry } = request;

    const prompt = `Analyze this Reddit post for lead generation potential:

**Business Context:**
Description: ${businessDescription}
Industry: ${industry}
Target Keywords: ${targetKeywords.join(', ')}

**Reddit Post:**
Subreddit: r/${post.subreddit}
Title: ${post.title}
Content: ${post.selftext}
Author: u/${post.author}
Score: ${post.score}
Comments: ${post.num_comments}

**Analysis Required:**
1. Score this post from 0-100 for lead generation potential
2. Explain your reasoning
3. Recommend the best action (comment, DM, or pass)
4. Suggest a specific response if action is recommended

**Scoring Factors to Consider:**
- Relevance to business/industry
- User's apparent need/pain point
- Engagement potential
- Community context
- Timing and post activity

Respond in JSON format:
{
  "score": number,
  "reasoning": "detailed explanation",
  "actionRecommendation": "comment|dm|pass",
  "suggestedResponse": "specific response text or empty string"
}`;

    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: 'You are an expert in B2B lead generation and Reddit community engagement. Analyze posts for genuine business opportunities while maintaining authentic, helpful communication.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 800,
        temperature: 0.3,
      });

      const result = JSON.parse(response.choices[0]?.message?.content || '{}');
      return {
        score: result.score || 0,
        reasoning: result.reasoning || 'Analysis failed',
        actionRecommendation: result.actionRecommendation || 'pass',
        suggestedResponse: result.suggestedResponse || '',
      };
    } catch (error) {
      console.error('Lead scoring error:', error);
      return {
        score: 0,
        reasoning: 'Failed to analyze post',
        actionRecommendation: 'pass',
        suggestedResponse: '',
      };
    }
  }

  static async optimizeContent(request: ContentOptimizationRequest): Promise<{
    optimizedContent: string;
    suggestions: string[];
    engagementPrediction: number;
  }> {
    const { content, subreddit, purpose } = request;

    const prompt = `Optimize this Reddit content for r/${subreddit}:

**Original Content:**
${content}

**Optimization Goal:** ${purpose}
**Target Subreddit:** r/${subreddit}

**Please provide:**
1. Optimized version of the content
2. Specific improvement suggestions
3. Engagement prediction score (0-100)

**Optimization Focus:**
- Community-appropriate language and tone
- Better engagement triggers
- Improved structure and readability
- Strategic keyword placement
- Call-to-action optimization
- Value proposition clarity

Respond in JSON format:
{
  "optimizedContent": "improved version",
  "suggestions": ["suggestion 1", "suggestion 2", "..."],
  "engagementPrediction": number
}`;

    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: 'You are a Reddit content optimization expert who understands community dynamics, engagement psychology, and content performance factors.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 1000,
        temperature: 0.4,
      });

      const result = JSON.parse(response.choices[0]?.message?.content || '{}');
      return {
        optimizedContent: result.optimizedContent || content,
        suggestions: result.suggestions || [],
        engagementPrediction: result.engagementPrediction || 50,
      };
    } catch (error) {
      console.error('Content optimization error:', error);
      return {
        optimizedContent: content,
        suggestions: ['Failed to optimize content'],
        engagementPrediction: 50,
      };
    }
  }

  static async generateCommentSuggestions(
    post: RedditPost,
    businessContext: string,
    count: number = 3
  ): Promise<string[]> {
    const prompt = `Generate ${count} different comment suggestions for this Reddit post:

**Post Details:**
Subreddit: r/${post.subreddit}
Title: ${post.title}
Content: ${post.selftext}

**Business Context:** ${businessContext}

**Requirements:**
- Each comment should be genuinely helpful
- Vary the approach (direct help, question, experience sharing)
- Maintain authenticity and community fit
- Subtly position expertise without being promotional
- 2-4 sentences each

Generate ${count} distinct comment options:`;

    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: 'You are an expert at creating authentic, helpful Reddit comments that build trust and demonstrate expertise naturally.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 600,
        temperature: 0.8,
      });

      const content = response.choices[0]?.message?.content || '';

      // Parse the response into individual comments
      const suggestions = content
        .split(/\d+[\.\)]\s*/)
        .filter(s => s.trim().length > 10)
        .map(s => s.trim())
        .slice(0, count);

      return suggestions.length > 0 ? suggestions : ['Failed to generate suggestions'];
    } catch (error) {
      console.error('Comment suggestions error:', error);
      return ['Failed to generate comment suggestions'];
    }
  }

  static async analyzeSubredditCulture(subreddit: string, samplePosts: RedditPost[]): Promise<{
    culture: string;
    bestPractices: string[];
    avoidTopics: string[];
    toneRecommendation: string;
  }> {
    const postsText = samplePosts
      .slice(0, 10)
      .map(p => `Title: ${p.title}\nContent: ${p.selftext?.slice(0, 200)}`)
      .join('\n\n---\n\n');

    const prompt = `Analyze the culture and communication style of r/${subreddit} based on these sample posts:

${postsText}

Provide insights about:
1. Overall community culture and values
2. Best practices for posting/commenting
3. Topics or approaches to avoid
4. Recommended tone and communication style

Respond in JSON format:
{
  "culture": "description of community culture",
  "bestPractices": ["practice 1", "practice 2", "..."],
  "avoidTopics": ["topic 1", "topic 2", "..."],
  "toneRecommendation": "recommended tone"
}`;

    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: 'You are an expert in Reddit community analysis and social dynamics. Provide actionable insights for successful community engagement.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 800,
        temperature: 0.3,
      });

      const result = JSON.parse(response.choices[0]?.message?.content || '{}');
      return {
        culture: result.culture || 'Analysis unavailable',
        bestPractices: result.bestPractices || [],
        avoidTopics: result.avoidTopics || [],
        toneRecommendation: result.toneRecommendation || 'helpful and respectful',
      };
    } catch (error) {
      console.error('Subreddit analysis error:', error);
      return {
        culture: 'Analysis failed',
        bestPractices: [],
        avoidTopics: [],
        toneRecommendation: 'helpful and respectful',
      };
    }
  }
}