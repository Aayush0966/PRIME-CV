import { createFeedbackInDb } from '@/lib/dbConnect';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { rating, userId, feedback } = body;
    // Validate required fields
    if (!rating) {
      return NextResponse.json(
        { error: 'Rating is required' },
        { status: 400 }
      );
    }

    await createFeedbackInDb(userId, feedback, rating);

    return NextResponse.json(
      { message: 'Feedback submitted successfully' },
      { status: 200 }
    );

  } catch (error) {
    console.error('Error processing feedback:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
