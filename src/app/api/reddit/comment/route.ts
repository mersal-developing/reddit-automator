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

    const { thingId, text } = await request.json();

    if (!thingId || !text) {
      return NextResponse.json({ error: 'Thing ID and text required' }, { status: 400 });
    }

    // Set the access token for this request
    reddit['accessToken'] = accessToken;

    const result = await reddit.submitComment(thingId, text);

    if (result.json?.errors?.length > 0) {
      return NextResponse.json({
        error: 'Comment submission failed',
        details: result.json.errors
      }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      commentId: result.json?.data?.things?.[0]?.data?.id,
      permalink: result.json?.data?.things?.[0]?.data?.permalink
    });
  } catch (error) {
    console.error('Reddit comment API error:', error);
    return NextResponse.json({ error: 'Failed to submit comment' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const postId = searchParams.get('postId');
    const subreddit = searchParams.get('subreddit');

    if (!postId || !subreddit) {
      return NextResponse.json({ error: 'Post ID and subreddit required' }, { status: 400 });
    }

    const comments = await reddit.getPostComments(postId, subreddit);

    return NextResponse.json({ comments });
  } catch (error) {
    console.error('Reddit comments fetch API error:', error);
    return NextResponse.json({ error: 'Failed to fetch comments' }, { status: 500 });
  }
}