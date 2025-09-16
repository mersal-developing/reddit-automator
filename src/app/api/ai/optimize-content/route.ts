import { NextRequest, NextResponse } from 'next/server';
import { AIService, ContentOptimizationRequest } from '@/lib/ai';
import { getServerSession } from 'next-auth';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const body: ContentOptimizationRequest = await request.json();

    if (!body.content || !body.subreddit || !body.purpose) {
      return NextResponse.json({
        error: 'Content, subreddit, and purpose are required'
      }, { status: 400 });
    }

    const result = await AIService.optimizeContent(body);

    return NextResponse.json({
      ...result,
      success: true
    });
  } catch (error) {
    console.error('AI content optimization error:', error);
    return NextResponse.json({
      error: 'Failed to optimize content'
    }, { status: 500 });
  }
}