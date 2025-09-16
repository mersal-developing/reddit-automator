import { NextRequest, NextResponse } from 'next/server';
import { reddit } from '@/lib/reddit';
import { getServerSession } from 'next-auth';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const subreddit = searchParams.get('subreddit');
    const sort = searchParams.get('sort') as 'hot' | 'new' | 'rising' | 'top' || 'hot';
    const limit = parseInt(searchParams.get('limit') || '25');
    const timeframe = searchParams.get('timeframe') as 'hour' | 'day' | 'week' | 'month' | 'year' | 'all';

    if (!subreddit) {
      return NextResponse.json({ error: 'Subreddit parameter required' }, { status: 400 });
    }

    const posts = await reddit.getSubredditPosts(subreddit, sort, limit, timeframe);

    return NextResponse.json({ posts });
  } catch (error) {
    console.error('Reddit posts API error:', error);
    return NextResponse.json({ error: 'Failed to fetch posts' }, { status: 500 });
  }
}