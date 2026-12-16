import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { auth } from '@/auth';
import { connectDB } from '@/lib/dbConnect';
import CvDataModel from '@/models/CvDataModel';
import { generateCvPdf } from '@/lib/pdf/pdf-service';
import { cvSchema, parseCv } from '@/lib/cv/schema';
import { fileSafeName } from '@/lib/cv/format';
import { TEMPLATES } from '@/lib/cv/templates';
import { clientKey, rateLimit } from '@/lib/server/rate-limit';
import type { CvData } from '@/types/CvData';

// Playwright requires the Node.js runtime (not the Edge runtime).
export const runtime = 'nodejs';
// PDF generation spins up Chromium; give it room on serverless platforms.
export const maxDuration = 60;

const body = z
  .object({
    kind: z.enum(['cv', 'cover']).default('cv'),
    template: z.number().int().default(0),
    layout: z.enum(['a4', 'single']).default('a4'),
    cvData: cvSchema.optional(),
  })
  .refine((b) => b.kind === 'cover' || TEMPLATES.some((t) => t.id === b.template), { message: 'Unknown template', path: ['template'] });

/** Export works for everyone. No account is needed to download your own CV. */
export async function POST(req: NextRequest) {
  const limit = rateLimit(`pdf:${clientKey(req)}`, 8, 60_000);
  if (!limit.ok) {
    return NextResponse.json(
      { error: `You are exporting too fast. Try again in ${limit.retryAfter}s.` },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfter) } },
    );
  }

  if (Number(req.headers.get('content-length') ?? 0) > 1_500_000) {
    return NextResponse.json({ error: 'CV is too large to export.' }, { status: 413 });
  }

  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid export request.' }, { status: 400 });
  }
  const { template, layout, kind } = parsed.data;

  // Prefer the live editor state so the PDF matches the preview exactly. Signed-in
  // users who send nothing fall back to their saved cloud copy.
  let cvData: CvData | undefined = parsed.data.cvData as CvData | undefined;
  if (!cvData) {
    const session = await auth();
    if (session?.user?._id) {
      await connectDB();
      const record = await CvDataModel.findOne({ userId: session.user._id }).lean();
      const saved = parseCv((record as { data?: unknown } | null)?.data);
      if (saved.ok) cvData = saved.data;
    }
  }
  if (!cvData) {
    return NextResponse.json({ error: 'No CV data to export.' }, { status: 400 });
  }

  try {
    const pdf = await generateCvPdf({ origin: req.nextUrl.origin, template, cvData, layout: kind === 'cover' ? 'a4' : layout, kind });
    return new NextResponse(pdf as unknown as BodyInit, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${fileSafeName(cvData)}_${kind === 'cover' ? 'cover_letter' : 'cv'}.pdf"`,
        'Content-Length': String(pdf.length),
        'Cache-Control': 'no-store',
      },
    });
  } catch (error) {
    console.error('PDF generation failed:', error);
    return NextResponse.json(
      { error: 'Could not generate the PDF on the server. You can still use Print and choose "Save as PDF".' },
      { status: 500 },
    );
  }
}
