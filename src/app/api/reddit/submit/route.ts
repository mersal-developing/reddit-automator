import { NextRequest, NextResponse } from 'next/server';
import { reddit } from '@/lib/reddit';
import { getServerSession } from 'next-auth';
import { cookies } from 'next/headers';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const cookieStore = cookies();
    const accessToken = cookieStore.get('reddit_access_token')?.value;

    if (!accessToken) {
      return NextResponse.json({ error: 'Reddit not connected' }, { status: 401 });
    }

    const { subreddit, title, text, url, flair_id } = await request.json();

    if (!subreddit || !title) {
      return NextResponse.json({ error: 'Subreddit and title required' }, { status: 400 });
    }

    if (!text && !url) {
      return NextResponse.json({ error: 'Either text or url required' }, { status: 400 });
    }

    // Set the access token for this request
    reddit['accessToken'] = accessToken;

    const result = await reddit.submitPost(subreddit, title, text, url, flair_id);

    if (result.json?.errors?.length > 0) {
      return NextResponse.json({
        error: 'Submission failed',
        details: result.json.errors
      }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      postId: result.json?.data?.id,
      url: result.json?.data?.url,
      permalink: `https://reddit.com${result.json?.data?.permalink}`
    });
  } catch (error) {
    console.error('Reddit submit API error:', error);
    return NextResponse.json({ error: 'Failed to submit post' }, { status: 500 });
  }
}