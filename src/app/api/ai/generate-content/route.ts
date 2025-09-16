import { NextRequest, NextResponse } from 'next/server';
import { AIService, ContentGenerationRequest } from '@/lib/ai';
import { getServerSession } from 'next-auth';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const body: ContentGenerationRequest = await request.json();

    if (!body.type || !body.subreddit) {
      return NextResponse.json({
        error: 'Type and subreddit are required'
      }, { status: 400 });
    }

    const content = await AIService.generateContent(body);

    return NextResponse.json({
      content,
      success: true
    });
  } catch (error) {
    console.error('AI content generation error:', error);
    return NextResponse.json({
      error: 'Failed to generate content'
    }, { status: 500 });
  }
}