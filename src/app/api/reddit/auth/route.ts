import { NextRequest, NextResponse } from 'next/server';
import { reddit } from '@/lib/reddit';
import { getServerSession } from 'next-auth';
import { cookies } from 'next/headers';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');
  const state = searchParams.get('state');
  const error = searchParams.get('error');

  if (error) {
    return NextResponse.redirect(`${process.env.NEXTAUTH_URL}/dashboard?error=reddit_auth_failed`);
  }

  if (!code || !state) {
    return NextResponse.redirect(`${process.env.NEXTAUTH_URL}/dashboard?error=invalid_reddit_callback`);
  }

  try {
    const session = await getServerSession();
    if (!session?.user?.email) {
      return NextResponse.redirect(`${process.env.NEXTAUTH_URL}/login?error=not_authenticated`);
    }

    const redirectUri = `${process.env.NEXTAUTH_URL}/api/reddit/auth`;
    const tokens = await reddit.getUserToken(code, redirectUri);

    const cookieStore = cookies();
    cookieStore.set('reddit_access_token', tokens.access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: tokens.expires_in,
    });

    if (tokens.refresh_token) {
      cookieStore.set('reddit_refresh_token', tokens.refresh_token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 365, // 1 year
      });
    }

    return NextResponse.redirect(`${process.env.NEXTAUTH_URL}/dashboard?success=reddit_connected`);
  } catch (error) {
    console.error('Reddit OAuth error:', error);
    return NextResponse.redirect(`${process.env.NEXTAUTH_URL}/dashboard?error=reddit_token_failed`);
  }
}