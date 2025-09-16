import { NextRequest, NextResponse } from 'next/server';
import { AIService } from '@/lib/ai';
import { reddit } from '@/lib/reddit';
import { getServerSession } from 'next-auth';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const { subreddit } = await request.json();

    if (!subreddit) {
      return NextResponse.json({
        error: 'Subreddit name is required'
      }, { status: 400 });
    }

    // Fetch sample posts for analysis
    const samplePosts = await reddit.getSubredditPosts(subreddit, 'hot', 20);

    const analysis = await AIService.analyzeSubredditCulture(subreddit, samplePosts);

    return NextResponse.json({
      ...analysis,
      subreddit,
      analyzedPosts: samplePosts.length,
      success: true
    });
  } catch (error) {
    console.error('AI subreddit analysis error:', error);
    return NextResponse.json({
      error: 'Failed to analyze subreddit'
    }, { status: 500 });
  }
}