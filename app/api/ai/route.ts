import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { aiEnabled, clean, generate } from '@/lib/server/ai';
import { clientKey, rateLimit } from '@/lib/server/rate-limit';
import { cvSchema } from '@/lib/cv/schema';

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
    task: z.literal('tailor'),
    description: z.string().min(80).max(6000),
    company: z.string().max(120).optional(),
    role: z.string().max(120).optional(),
    jobTitle: z.string().max(120).default(''),
    summary: z.string().max(2500).default(''),
    skills: z.array(z.string().max(60)).max(40).default([]),
    experience: z
      .array(z.object({ title: z.string().max(160), company: z.string().max(160), bullets: z.array(z.string().max(500)).max(8) }))
      .max(8)
      .default([]),
  }),
  z.object({
    task: z.literal('cover'),
    tone: z.enum(['professional', 'warm', 'direct']).default('professional'),
    name: z.string().max(160).default(''),
    jobTitle: z.string().max(120).default(''),
    company: z.string().max(120).optional(),
    role: z.string().max(120).optional(),
    recipient: z.string().max(120).optional(),
    description: z.string().max(6000).optional(),
    summary: z.string().max(2500).default(''),
    skills: z.array(z.string().max(60)).max(30).default([]),
    experience: z
      .array(z.object({ title: z.string().max(160), company: z.string().max(160), bullets: z.array(z.string().max(500)).max(6) }))
      .max(4)
      .default([]),
  }),
  z.object({
    task: z.literal('structure'),
    text: z.string().min(40).max(20000),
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

    if (input.task === 'tailor') return NextResponse.json(await tailor(input));
    if (input.task === 'cover') {
      const text = await generate(coverPrompt(input), 900, 40_000);
      return NextResponse.json({ text: text.replace(/^(dear [^\n]*\n+)/i, '').replace(/\n+(sincerely|best regards|kind regards|regards|yours)[\s\S]*$/i, '').trim() });
    }
    if (input.task === 'structure') return NextResponse.json({ cv: await structure(input.text) });

    const text = await generate(
      `Rewrite this CV ${input.kind} to be clearer, more specific and shorter. Keep every fact. ` +
        `Text: "${clean(input.text, 1500)}". Return only the rewritten text.`,
      400,
    );
    return NextResponse.json({ text });
  } catch (e) {
    console.error('AI error', e instanceof Error ? e.message : e);
    if (e instanceof Error && e.message === 'bad_format') {
      return NextResponse.json({ error: 'The AI returned an unexpected format. Try again.' }, { status: 502 });
    }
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

type TailorInput = Extract<z.infer<typeof body>, { task: 'tailor' }>;
type CoverInput = Extract<z.infer<typeof body>, { task: 'cover' }>;

/** Pull the first balanced-looking JSON object out of a model reply. */
function parseJsonObject(raw: string): unknown {
  const start = raw.indexOf('{');
  const end = raw.lastIndexOf('}');
  if (start === -1 || end <= start) return null;
  try {
    return JSON.parse(raw.slice(start, end + 1));
  } catch {
    return null;
  }
}

const norm = (s: string) => s.trim().toLowerCase();

async function tailor(input: TailorInput) {
  const raw = await generate(
    `Tailor a CV to a job posting without inventing anything.\n` +
      `JOB${input.company ? ` at ${clean(input.company, 120)}` : ''}${input.role ? ` (${clean(input.role, 120)})` : ''}:\n"""${input.description.slice(0, 6000)}"""\n\n` +
      `CANDIDATE:\nCurrent title: ${clean(input.jobTitle, 120)}\nSummary: ${clean(input.summary, 2500)}\n` +
      `Skills: ${JSON.stringify(input.skills.map((s) => clean(s, 60)))}\n` +
      `Experience: ${JSON.stringify(input.experience.map((e) => ({ title: clean(e.title, 160), company: clean(e.company, 160), bullets: e.bullets.map((b) => clean(b, 500)) })))}\n\n` +
      `Rules:\n- Only use facts present in the candidate data. Never add employers, tools, skills, degrees, dates or numbers that are not there. If a bullet would benefit from a figure you do not have, write a placeholder like [30%].\n` +
      `- Rewrite the summary (2 to 3 sentences, no first-person pronouns) to speak to this job using the candidate's real strengths.\n` +
      `- "skills" must be the candidate's existing skills only, reordered so the ones most relevant to the job come first. Do not add or remove any.\n` +
      `- "experience" must have exactly one entry per candidate job, in the same order. Reword that job's bullets to foreground what matters for this posting, keeping every fact. Same number of bullets.\n` +
      `- "notes": up to 3 short, honest observations, such as a requirement in the posting the candidate does not show evidence for.\n` +
      `Return only JSON: {"summary": string, "skills": string[], "experience": [{"bullets": string[]}], "notes": string[]}`,
    1800,
    45_000,
  );
  const obj = parseJsonObject(raw) as { summary?: unknown; skills?: unknown; experience?: unknown; notes?: unknown } | null;
  if (!obj) throw new Error('bad_format');

  // Enforce the "no invention" rule on the server: skills can only be reordered.
  const allowed = new Map(input.skills.map((s) => [norm(s), s] as const));
  const ordered: string[] = [];
  if (Array.isArray(obj.skills)) {
    for (const s of obj.skills) {
      const hit = allowed.get(norm(String(s)));
      if (hit && !ordered.includes(hit)) ordered.push(hit);
    }
  }
  for (const s of input.skills) if (!ordered.includes(s)) ordered.push(s);

  const modelExp = Array.isArray(obj.experience) ? obj.experience : [];
  const experience = input.experience.map((orig, i) => {
    const b = (modelExp[i] as { bullets?: unknown } | undefined)?.bullets;
    const bullets = Array.isArray(b) ? b.map((x) => clean(x, 500)).filter(Boolean).slice(0, orig.bullets.length || 6) : [];
    return { bullets: bullets.length ? bullets : orig.bullets };
  });

  return {
    summary: clean(obj.summary, 1500) || input.summary,
    skills: ordered,
    experience,
    notes: Array.isArray(obj.notes) ? obj.notes.map((n) => clean(n, 240)).filter(Boolean).slice(0, 3) : [],
  };
}

const TONES = {
  professional: 'professional and confident, plain and precise',
  warm: 'warm and personable while staying professional',
  direct: 'direct and brief, no filler',
} as const;

function coverPrompt(i: CoverInput) {
  return (
    `Write the body of a cover letter, 3 short paragraphs, about 180 to 230 words, tone: ${TONES[i.tone]}.\n` +
    `Do NOT include a greeting, a sign-off or the candidate's name; only the paragraphs separated by blank lines.\n` +
    `Candidate: ${clean(i.name, 160) || 'the candidate'}, ${clean(i.jobTitle, 120)}.\n` +
    `Applying for: ${clean(i.role, 120) || clean(i.jobTitle, 120) || 'the role'}${i.company ? ` at ${clean(i.company, 120)}` : ''}.\n` +
    (i.description ? `Job posting:\n"""${i.description.slice(0, 6000)}"""\n` : '') +
    `Candidate summary: ${clean(i.summary, 2500)}\nSkills: ${i.skills.map((s) => clean(s, 60)).join(', ')}\n` +
    `Recent experience: ${JSON.stringify(i.experience.map((e) => ({ title: clean(e.title, 160), company: clean(e.company, 160), bullets: e.bullets.map((b) => clean(b, 500)) })))}\n` +
    `Rules: use only facts above; never invent employers, numbers, tools or achievements; use at most two concrete achievements; ` +
    `connect them to what the posting asks for; do not repeat the CV line by line; avoid cliches such as "I am writing to express my interest" and "passionate". ` +
    `If a company name is missing, write [Company] instead of guessing.`
  );
}

const STRUCTURE_SHAPE =
  '{"profile":{"firstName":"","lastName":"","jobTitle":"","about":""},' +
  '"contact":{"phone":"","email":"","address":"","linkedin":"","github":"","portfolio":"","website":""},' +
  '"hardSkills":[""],"softSkills":[""],' +
  '"experience":[{"company":"","title":"","period":"","achievements":[""]}],' +
  '"education":[{"institution":"","degree":"","period":""}],' +
  '"projects":[{"title":"","description":"","technologies":[""],"projectUrl":"","githubUrl":"","period":""}],' +
  '"certifications":[{"title":"","issuer":"","year":""}],' +
  '"languages":[{"name":"","level":""}],' +
  '"awards":[{"title":"","year":""}]}';

async function structure(text: string) {
  const raw = await generate(
    `Extract the CV below into JSON with exactly this shape (omit nothing; use "" or [] when absent):\n${STRUCTURE_SHAPE}\n\n` +
      `Rules: copy facts exactly as written, never invent or infer missing details; keep each job's bullets as separate achievements; ` +
      `"period" like "Mar 2020 - Present"; put technical skills in hardSkills and interpersonal ones in softSkills; most recent job first. ` +
      `Return only the JSON.\n\nCV TEXT:\n"""${text.replace(/\u0000/g, '')}"""`,
    3500,
    55_000,
  );
  const obj = parseJsonObject(raw) as Record<string, unknown> | null;
  if (!obj) throw new Error('bad_format');
  // Never accept fields the model should not set.
  for (const k of ['meta', 'target', 'coverLetter']) delete obj[k];
  if (obj.profile && typeof obj.profile === 'object') delete (obj.profile as Record<string, unknown>).imageUrl;
  const parsed = cvSchema.safeParse(obj);
  if (!parsed.success) throw new Error('bad_format');
  return parsed.data;
}
