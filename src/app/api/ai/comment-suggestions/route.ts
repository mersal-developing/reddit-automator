import { NextRequest, NextResponse } from 'next/server';
import { AIService } from '@/lib/ai';
import { getServerSession } from 'next-auth';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const { post, businessContext, count = 3 } = await request.json();

    if (!post || !businessContext) {
      return NextResponse.json({
        error: 'Post and business context are required'
      }, { status: 400 });
    }

    const suggestions = await AIService.generateCommentSuggestions(
      post,
      businessContext,
      count
    );

    return NextResponse.json({
      suggestions,
      success: true
    });
  } catch (error) {
    console.error('AI comment suggestions error:', error);
    return NextResponse.json({
      error: 'Failed to generate comment suggestions'
    }, { status: 500 });
  }
}