import { NextRequest, NextResponse } from 'next/server';
import { reddit } from '@/lib/reddit';
import { getServerSession } from 'next-auth';
import { randomBytes } from 'crypto';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const state = randomBytes(32).toString('hex');
    const redirectUri = `${process.env.NEXTAUTH_URL}/api/reddit/auth`;
    const scopes = ['identity', 'read', 'submit', 'vote', 'edit'];

    const authUrl = reddit.generateAuthUrl(redirectUri, state, scopes);

    const response = NextResponse.json({ authUrl });
    response.cookies.set('reddit_oauth_state', state, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 600, // 10 minutes
    });

    return response;
  } catch (error) {
    console.error('Reddit connect error:', error);
    return NextResponse.json({ error: 'Failed to generate auth URL' }, { status: 500 });
  }
}