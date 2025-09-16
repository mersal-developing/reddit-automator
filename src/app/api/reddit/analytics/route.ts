import { NextRequest, NextResponse } from 'next/server';
import { reddit } from '@/lib/reddit';
import { RedditGrowthUtils } from '@/lib/reddit-utils';
import { getServerSession } from 'next-auth';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const { subreddits, timeframe = 'week', analysisType = 'growth' } = await request.json();

    if (!subreddits || !Array.isArray(subreddits)) {
      return NextResponse.json({ error: 'Subreddits array required' }, { status: 400 });
    }

    const allPosts = [];

    for (const subreddit of subreddits) {
      try {
        const posts = await reddit.getSubredditPosts(subreddit, 'top', 100, timeframe as any);
        allPosts.push(...posts);
      } catch (error) {
        console.error(`Failed to fetch posts from r/${subreddit}:`, error);
      }
    }

    let analytics;

    switch (analysisType) {
      case 'growth':
        analytics = RedditGrowthUtils.analyzeSubredditGrowth(allPosts);
        break;
      case 'timing':
        analytics = {
          optimalTimes: RedditGrowthUtils.findOptimalPostingTimes(allPosts),
          analytics: RedditGrowthUtils.analyzeSubredditGrowth(allPosts)
        };
        break;
      case 'content':
        analytics = {
          contentIdeas: RedditGrowthUtils.generateContentIdeas(allPosts, subreddits[0]),
          analytics: RedditGrowthUtils.analyzeSubredditGrowth(allPosts)
        };
        break;
      default:
        analytics = RedditGrowthUtils.analyzeSubredditGrowth(allPosts);
    }

    return NextResponse.json({
      analytics,
      totalPosts: allPosts.length,
      subredditsAnalyzed: subreddits.length,
      timeframe
    });
  } catch (error) {
    console.error('Reddit analytics API error:', error);
    return NextResponse.json({ error: 'Failed to generate analytics' }, { status: 500 });
  }
}