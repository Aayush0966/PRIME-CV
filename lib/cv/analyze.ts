import type { CvData } from '@/types/CvData';
import { PLACEHOLDER_NAME } from './roles';

/**
 * Local CV analysis. Nothing leaves the browser: no API, no account.
 * Two tools:
 *  - analyzeCv:   a checklist score for completeness, clarity and ATS safety.
 *  - matchJob:    keyword overlap between a pasted job description and the CV.
 */

export type Severity = 'fix' | 'improve' | 'ok';

export interface Check {
  id: string;
  severity: Severity;
  title: string;
  detail: string;
  /** Editor step to jump to (0-based index into SECTIONS). */
  step?: 'about' | 'education' | 'experience' | 'projects' | 'skills' | 'extras';
}

export interface Analysis {
  score: number;
  checks: Check[];
}

export const STRONG_VERBS = new Set(
  ('achieved accelerated added administered analysed analyzed architected automated built championed cut delivered designed developed directed drove ' +
    'established executed expanded founded generated grew implemented improved increased introduced launched led managed mentored migrated negotiated ' +
    'optimised optimized orchestrated owned partnered pioneered planned produced raised rebuilt redesigned reduced replaced resolved scaled secured shipped ' +
    'simplified spearheaded streamlined structured supported trained transformed unified won wrote created coordinated completed organised organized ' +
    'maintained collaborated conducted configured deployed documented facilitated identified integrated monitored operated presented researched tested')
    .split(' '),
);

const words = (s: string) => (s.match(/[\p{L}\p{N}'’-]+/gu) ?? []).length;

export function analyzeCv(cv: CvData): Analysis {
  const checks: Check[] = [];
  const add = (c: Check) => checks.push(c);
  const p = cv.profile;
  const c = cv.contact;

  // --- Placeholders ---
  const isPlaceholderName = p.firstName === PLACEHOLDER_NAME.first && p.lastName === PLACEHOLDER_NAME.last;
  if (!p.firstName.trim() || !p.lastName.trim() || isPlaceholderName) {
    add({ id: 'name', severity: 'fix', title: 'Add your real name', detail: 'The name is empty or still the “Your Name” placeholder.', step: 'about' });
  } else add({ id: 'name', severity: 'ok', title: 'Name present', detail: '' });

  const text = JSON.stringify(cv);
  if (/you@example\.com|Company Name|Your University|linkedin\.com\/in\/yourname|github\.com\/yourname|\+1 555 010/.test(text)) {
    add({ id: 'placeholders', severity: 'fix', title: 'Replace placeholder details', detail: 'Starter text such as “Company Name”, “Your University” or you@example.com is still in your CV.', step: 'about' });
  }
  if (/\[[^\]]{1,20}\]/.test(JSON.stringify([cv.experience, cv.projects, p.about]))) {
    add({ id: 'brackets', severity: 'fix', title: 'Fill in the [bracketed] numbers', detail: 'Suggested bullets use [30%]-style placeholders. Replace them with your real figures, or rewrite the line.', step: 'experience' });
  }

  // --- Contact ---
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c.email.trim());
  if (!emailOk) add({ id: 'email', severity: 'fix', title: 'Add a valid email', detail: 'Recruiters and applicant tracking systems look for an email first.', step: 'about' });
  else add({ id: 'email', severity: 'ok', title: 'Email present', detail: '' });
  if (!c.phone.trim()) add({ id: 'phone', severity: 'improve', title: 'Add a phone number', detail: 'Optional, but many recruiters call before they write.', step: 'about' });

  // --- Summary ---
  const sw = words(p.about);
  if (sw === 0) add({ id: 'summary', severity: 'fix', title: 'Write a short summary', detail: 'Two or three sentences on what you do and what you are good at.', step: 'about' });
  else if (sw < 25) add({ id: 'summary', severity: 'improve', title: 'Summary is very short', detail: `${sw} words. Aim for 40 to 70 so it carries role, strengths and focus.`, step: 'about' });
  else if (sw > 110) add({ id: 'summary', severity: 'improve', title: 'Summary is long', detail: `${sw} words. Trim to under 80; recruiters skim it.`, step: 'about' });
  else add({ id: 'summary', severity: 'ok', title: 'Summary length is good', detail: '' });
  if (/\b(I|my|me)\b/.test(p.about)) add({ id: 'pronouns', severity: 'improve', title: 'Drop first-person pronouns', detail: 'CV summaries read tighter without “I” and “my”.', step: 'about' });
  if (/\b(passionate|synergy|results-driven|go-getter|hard-working|team player)\b/i.test(p.about)) {
    add({ id: 'buzz', severity: 'improve', title: 'Replace buzzwords', detail: 'Words like “passionate” or “results-driven” say nothing. Name a skill or a result instead.', step: 'about' });
  }

  // --- Experience ---
  if (!cv.experience.length) {
    add({ id: 'exp', severity: 'improve', title: 'Add work experience', detail: 'If you are early in your career, add internships, volunteering or projects instead.', step: 'experience' });
  } else {
    const bullets = cv.experience.flatMap((e) => e.achievements).filter(Boolean);
    if (!bullets.length) {
      add({ id: 'bullets', severity: 'fix', title: 'Add achievement bullets', detail: 'Each role should have 2 to 5 bullets saying what you did and what changed.', step: 'experience' });
    } else {
      const withVerb = bullets.filter((b) => STRONG_VERBS.has((b.trim().split(/\s+/)[0] ?? '').toLowerCase().replace(/[^a-z]/g, '')));
      const withNumber = bullets.filter((b) => /\d/.test(b));
      const longOnes = bullets.filter((b) => words(b) > 32);
      if (withVerb.length / bullets.length < 0.6) {
        add({ id: 'verbs', severity: 'improve', title: 'Start bullets with action verbs', detail: `${withVerb.length} of ${bullets.length} bullets open with a strong verb such as “Built” or “Reduced”.`, step: 'experience' });
      } else add({ id: 'verbs', severity: 'ok', title: 'Bullets open with action verbs', detail: '' });
      if (withNumber.length / bullets.length < 0.35) {
        add({ id: 'numbers', severity: 'improve', title: 'Add numbers to your results', detail: `Only ${withNumber.length} of ${bullets.length} bullets include a figure (%, time, money, users, scale).`, step: 'experience' });
      } else add({ id: 'numbers', severity: 'ok', title: 'Results are quantified', detail: '' });
      if (longOnes.length) add({ id: 'long', severity: 'improve', title: 'Shorten long bullets', detail: `${longOnes.length} bullet(s) are over 32 words. One line or two reads best.`, step: 'experience' });
    }
    const missingDates = cv.experience.filter((e) => !e.period.trim()).length;
    if (missingDates) add({ id: 'dates', severity: 'improve', title: 'Add dates to every role', detail: `${missingDates} role(s) have no period.`, step: 'experience' });
  }

  // --- Skills ---
  const skillCount = cv.hardSkills.length;
  if (skillCount < 5) add({ id: 'skills', severity: 'improve', title: 'List more relevant skills', detail: `${skillCount} listed. 8 to 15 targeted skills help keyword matching.`, step: 'skills' });
  else if (skillCount > 25) add({ id: 'skills-many', severity: 'improve', title: 'Trim the skills list', detail: `${skillCount} skills reads as a keyword dump. Keep what you would be happy to be interviewed on.`, step: 'skills' });
  else add({ id: 'skills', severity: 'ok', title: 'Skills list is well sized', detail: '' });

  // --- Education / structure ---
  if (!cv.education.length) add({ id: 'edu', severity: 'improve', title: 'Add education', detail: 'Even a short line is expected by most recruiters and ATS parsers.', step: 'education' });

  if (p.imageUrl && !/^\/avatar\//.test(p.imageUrl)) {
    add({ id: 'photo', severity: 'improve', title: 'Photo included', detail: 'In the US, UK and Canada photos are discouraged on CVs. Keep it only if your region or employer expects one.', step: 'about' });
  }

  const fixes = checks.filter((x) => x.severity === 'fix').length;
  const improves = checks.filter((x) => x.severity === 'improve').length;
  const score = Math.max(0, Math.min(100, 100 - fixes * 14 - improves * 5));
  const order: Record<Severity, number> = { fix: 0, improve: 1, ok: 2 };
  checks.sort((a, b) => order[a.severity] - order[b.severity]);
  return { score, checks };
}

// ---------------------------------------------------------------------------
// Job description matching

const STOP = new Set(
  ('a about above after again all also am an and any are as at be because been before being below between both but by can could did do does doing down during each ' +
    'few for from further had has have having he her here hers him his how i if in into is it its just let me more most my no nor not of off on once only or other our ' +
    'out over own same she should so some such than that the their them then there these they this those through to too under until up us very was we were what when ' +
    'where which while who whom why will with would you your youll youre ability able including include includes etc using use used work working works well strong ' +
    'experience experienced years year team teams role roles looking join must should plus preferred required requirements responsibilities responsible job company ' +
    'candidate candidates opportunity opportunities skills skill knowledge understanding excellent good great new related relevant across within ensure ensuring help ' +
    'helps like need needs want etc eg ie per via based high highly day days time part full able get make making take')
    .split(' '),
);

const tokenise = (s: string) =>
  (s.toLowerCase().match(/[a-z][a-z0-9+#.\-/]*[a-z0-9+#]|[a-z]/g) ?? []).map((t) => t.replace(/^[.\-/]+|[.\-/]+$/g, ''));

export interface JobMatch {
  /** 0-100 share of the job's key terms found in the CV. */
  score: number;
  matched: string[];
  missing: string[];
  total: number;
}

export function cvPlainText(cv: CvData): string {
  const parts = [
    cv.profile.jobTitle,
    cv.profile.about,
    cv.hardSkills.join(' '),
    cv.softSkills.join(' '),
    ...cv.experience.flatMap((e) => [e.title, e.company, ...e.achievements]),
    ...cv.projects.flatMap((p) => [p.title, p.description, p.technologies.join(' ')]),
    ...cv.education.flatMap((e) => [e.degree ?? '', e.institution]),
    ...(cv.certifications ?? []).map((c) => c.title),
    ...cv.languages.map((l) => l.name),
  ];
  return parts.join(' \n ');
}

export function matchJob(cv: CvData, jobDescription: string): JobMatch {
  const jdTokens = tokenise(jobDescription).filter((t) => t.length > 1 && !STOP.has(t) && !/^\d+$/.test(t));
  const counts = new Map<string, number>();
  for (const t of jdTokens) counts.set(t, (counts.get(t) ?? 0) + 1);

  // Bigrams catch terms like "machine learning" or "project management".
  const raw = tokenise(jobDescription);
  for (let i = 0; i < raw.length - 1; i++) {
    const [a, b] = [raw[i], raw[i + 1]];
    if (STOP.has(a) || STOP.has(b) || a.length < 3 || b.length < 3) continue;
    const gram = `${a} ${b}`;
    counts.set(gram, (counts.get(gram) ?? 0) + 1);
  }

  // Keep repeated terms and anything that looks technical (c++, node.js, ci/cd, c#).
  const looksTechnical = (t: string) => /[+#./]/.test(t) && t.length > 2;
  const keywords = [...counts.entries()]
    .filter(([term, n]) => (term.includes(' ') ? n >= 2 : n >= 2 || looksTechnical(term) || term.length >= 7))
    .sort((a, b) => b[1] - a[1] || b[0].length - a[0].length)
    .map(([t]) => t);

  // Drop single words already covered by a kept bigram.
  const grams = keywords.filter((k) => k.includes(' '));
  const terms = keywords.filter((k) => k.includes(' ') || !grams.some((g) => g.split(' ').includes(k))).slice(0, 40);

  const hay = ` ${tokenise(cvPlainText(cv)).join(' ')} `;
  const matched: string[] = [];
  const missing: string[] = [];
  for (const t of terms) (hay.includes(` ${t} `) || hay.includes(` ${t.replace(/s$/, '')} `) ? matched : missing).push(t);

  const total = terms.length;
  return { score: total ? Math.round((matched.length / total) * 100) : 0, matched, missing, total };
}
