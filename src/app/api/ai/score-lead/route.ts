import { NextRequest, NextResponse } from 'next/server';
import { AIService, LeadScoringRequest } from '@/lib/ai';
import { getServerSession } from 'next-auth';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const body: LeadScoringRequest = await request.json();

    if (!body.post || !body.businessDescription || !body.industry) {
      return NextResponse.json({
        error: 'Post, business description, and industry are required'
      }, { status: 400 });
    }

    const result = await AIService.scoreLeadOpportunity(body);

    return NextResponse.json({
      ...result,
      success: true
    });
  } catch (error) {
    console.error('AI lead scoring error:', error);
    return NextResponse.json({
      error: 'Failed to score lead opportunity'
    }, { status: 500 });
  }
}