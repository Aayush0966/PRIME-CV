import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { aiEnabled, clean, generate } from '@/lib/server/ai';
import { clientKey, rateLimit } from '@/lib/server/rate-limit';

export const runtime = 'nodejs';

const body = z.discriminatedUnion('task', [
  z.object({
    task: z.literal('summary'),
    jobTitle: z.string().max(120),
    skills: z.array(z.string().max(60)).max(20).default([]),
    seniority: z.string().max(40).optional(),
    current: z.string().max(1500).optional(),
  }),
  z.object({
    task: z.literal('bullets'),
    jobTitle: z.string().max(120),
    company: z.string().max(120).optional(),
    skills: z.array(z.string().max(60)).max(20).default([]),
    current: z.array(z.string().max(500)).max(10).default([]),
  }),
  z.object({
    task: z.literal('improve'),
    text: z.string().min(3).max(1500),
    kind: z.enum(['summary', 'bullet', 'project']).default('bullet'),
  }),
]);

/** Lets the UI hide AI buttons when no provider is configured. */
export async function GET() {
  return NextResponse.json({ enabled: aiEnabled() });
}

export async function POST(req: NextRequest) {
  if (!aiEnabled()) {
    return NextResponse.json({ error: 'AI suggestions are not configured on this server.', code: 'not_configured' }, { status: 501 });
  }

  const limit = rateLimit(`ai:${clientKey(req)}`, 12, 60_000);
  if (!limit.ok) {
    return NextResponse.json(
      { error: `Too many requests. Try again in ${limit.retryAfter}s.` },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfter) } },
    );
  }

  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  const input = parsed.data;

  try {
    if (input.task === 'summary') {
      const text = await generate(
        `Write a 2 to 3 sentence professional summary for a CV. No first-person pronouns ("I", "my"). ` +
          `Role: ${clean(input.jobTitle, 120)}. ${input.seniority ? `Level: ${clean(input.seniority, 40)}. ` : ''}` +
          `Key skills: ${input.skills.map((s) => clean(s, 60)).join(', ') || 'not given'}. ` +
          (input.current ? `Improve this draft instead of starting over: "${clean(input.current, 1500)}". ` : '') +
          `Plain text only.`,
        300,
      );
      return NextResponse.json({ text });
    }

    if (input.task === 'bullets') {
      const text = await generate(
        `Write 4 CV achievement bullets for the role "${clean(input.jobTitle, 120)}"${input.company ? ` at ${clean(input.company, 120)}` : ''}. ` +
          `Each starts with a strong past-tense verb, is under 24 words, and shows scope or impact. ` +
          `Skills to reflect where natural: ${input.skills.map((s) => clean(s, 60)).join(', ') || 'general'}. ` +
          (input.current.length ? `Existing bullets to improve and keep the facts of: ${input.current.map((s) => `"${clean(s, 500)}"`).join(' | ')}. ` : '') +
          `Return a JSON array of 4 strings and nothing else.`,
        500,
      );
      const items = parseList(text);
      if (!items.length) return NextResponse.json({ error: 'The AI returned an unexpected format. Try again.' }, { status: 502 });
      return NextResponse.json({ items });
    }

    const text = await generate(
      `Rewrite this CV ${input.kind} to be clearer, more specific and shorter. Keep every fact. ` +
        `Text: "${clean(input.text, 1500)}". Return only the rewritten text.`,
      400,
    );
    return NextResponse.json({ text });
  } catch (e) {
    console.error('AI error', e instanceof Error ? e.message : e);
    return NextResponse.json({ error: 'The AI service is unavailable right now. Try again shortly.' }, { status: 502 });
  }
}

function parseList(raw: string): string[] {
  const start = raw.indexOf('[');
  const end = raw.lastIndexOf(']');
  if (start !== -1 && end > start) {
    try {
      const arr = JSON.parse(raw.slice(start, end + 1));
      if (Array.isArray(arr)) return arr.map((x) => clean(x, 300)).filter(Boolean).slice(0, 6);
    } catch {
      /* fall through to line parsing */
    }
  }
  return raw
    .split('\n')
    .map((l) => l.replace(/^[-*•\d.)\s]+/, '').trim())
    .filter(Boolean)
    .slice(0, 6);
}
