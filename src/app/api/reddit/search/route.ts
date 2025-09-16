import { NextRequest, NextResponse } from 'next/server';
import { reddit } from '@/lib/reddit';
import { RedditGrowthUtils } from '@/lib/reddit-utils';
import { getServerSession } from 'next-auth';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const query = searchParams.get('query');
    const subreddit = searchParams.get('subreddit');
    const sort = searchParams.get('sort') as 'relevance' | 'hot' | 'top' | 'new' | 'comments' || 'relevance';
    const timeframe = searchParams.get('timeframe') as 'hour' | 'day' | 'week' | 'month' | 'year' | 'all';
    const limit = parseInt(searchParams.get('limit') || '25');
    const findLeads = searchParams.get('findLeads') === 'true';
    const keywords = searchParams.get('keywords')?.split(',') || [];

    if (!query) {
      return NextResponse.json({ error: 'Query parameter required' }, { status: 400 });
    }

    const posts = await reddit.searchPosts(query, subreddit || undefined, sort, timeframe, limit);

    let response: any = { posts };

    if (findLeads && keywords.length > 0) {
      const opportunities = RedditGrowthUtils.analyzeLeadOpportunities(posts, keywords);
      response.leadOpportunities = opportunities;
    }

    return NextResponse.json(response);
  } catch (error) {
    console.error('Reddit search API error:', error);
    return NextResponse.json({ error: 'Failed to search posts' }, { status: 500 });
  }
}