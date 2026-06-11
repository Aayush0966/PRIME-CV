import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { connectDB } from '@/lib/dbConnect';
import CvDataModel from '@/models/CvDataModel';
import { generateCvPdf } from '@/lib/pdf/pdf-service';
import type { CvData } from '@/types/CvData';

// Playwright requires the Node.js runtime (not the Edge runtime).
export const runtime = 'nodejs';
// PDF generation spins up Chromium; give it room on serverless platforms.
export const maxDuration = 60;

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json().catch(() => ({}));
  const template = Number(body?.template);

  if (!template || Number.isNaN(template)) {
    return NextResponse.json({ error: 'Invalid template' }, { status: 400 });
  }

  // Prefer the live client state (includes unsaved edits) so the PDF matches
  // exactly what the user sees in the preview. Fall back to the saved record.
  let cvData: CvData | undefined = body?.cvData;
  if (!cvData) {
    await connectDB();
    const record = await CvDataModel.findOne({ userId: session.user._id });
    cvData = record?.data as CvData | undefined;
  }

  if (!cvData) {
    return NextResponse.json({ error: 'No CV data found' }, { status: 404 });
  }

  try {
    const pdf = await generateCvPdf({
      origin: req.nextUrl.origin,
      template,
      cvData,
    });

    const safeName = (cvData.profile?.firstName || 'cv')
      .replace(/[^a-z0-9_-]/gi, '_')
      .toLowerCase();

    return new NextResponse(pdf as unknown as BodyInit, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${safeName}_resume.pdf"`,
        'Content-Length': String(pdf.length),
        'Cache-Control': 'no-store',
      },
    });
  } catch (error) {
    console.error('PDF generation failed:', error);
    return NextResponse.json(
      { error: 'Failed to generate PDF. Please try again.' },
      { status: 500 },
    );
  }
}
