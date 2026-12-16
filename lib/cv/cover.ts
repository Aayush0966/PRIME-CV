import type { CvData } from '@/types/CvData';
import { STRONG_VERBS, matchJob } from './analyze';
import { fullName } from './format';

export type CoverTone = NonNullable<CvData['coverLetter']>['tone'];

export const TONES: Array<{ id: CoverTone; label: string; hint: string }> = [
  { id: 'professional', label: 'Professional', hint: 'Confident and precise' },
  { id: 'warm', label: 'Warm', hint: 'Personable, still professional' },
  { id: 'direct', label: 'Direct', hint: 'Short, no filler' },
];

const firstSentence = (s: string) => (s.trim().match(/^.*?[.!?](?=\s|$)/)?.[0] ?? s.trim()).trim();
const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
const trimEnd = (s: string) => s.trim().replace(/[.\s]+$/, '');

/** Prefer bullets with a concrete figure and a strong opening verb. */
function bestBullets(cv: CvData, n: number) {
  const out: Array<{ company: string; text: string; score: number }> = [];
  cv.experience.slice(0, 3).forEach((e, ei) => {
    for (const b of e.achievements) {
      const text = b.trim();
      if (!text) continue;
      const verb = (text.split(/\s+/)[0] ?? '').toLowerCase().replace(/[^a-z]/g, '');
      const score = (/\d/.test(text) ? 2 : 0) + (STRONG_VERBS.has(verb) ? 2 : 0) + (ei === 0 ? 1 : 0) - (text.length > 220 ? 1 : 0);
      out.push({ company: e.company, text, score });
    }
  });
  return out.sort((a, b) => b.score - a.score).slice(0, n);
}

function list(items: string[]) {
  if (items.length <= 1) return items.join('');
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
}

/**
 * Writes a first draft from the CV alone, with no AI. It only restates facts
 * the CV already contains, and leaves [Company] where the name is missing.
 */
export function draftCoverLetter(cv: CvData, tone: CoverTone = 'professional'): string {
  const role = cv.target?.role?.trim() || cv.profile.jobTitle.trim() || '[Role]';
  const company = cv.target?.company?.trim() || '[Company]';
  const contraction = tone !== 'professional';
  const summary = firstSentence(cv.profile.about);
  const bullets = bestBullets(cv, 2);

  const p1 = [
    tone === 'direct' ? `I'm applying for the ${role} role at ${company}.` : `I am applying for the ${role} position at ${company}.`,
    summary && summary.length > 20 ? summary.replace(/^I\s+/, '') : '',
  ].filter(Boolean).join(' ');

  const p2 = bullets
    .map((b, i) => {
      const verb = (b.text.split(/\s+/)[0] ?? '').toLowerCase().replace(/[^a-z]/g, '');
      const isAction = STRONG_VERBS.has(verb);
      const clause = trimEnd(b.text);
      if (!isAction) return `${clause.charAt(0).toUpperCase()}${clause.slice(1)}.`;
      const sentence = `I ${lowerFirst(clause)}`;
      return i === 0 && b.company ? `At ${b.company}, ${sentence}.` : `${sentence}.`;
    })
    .join(' ');

  let p3 = '';
  if (cv.target?.description && cv.target.description.trim().length > 80) {
    const covered = matchJob(cv, cv.target.description).matched.filter((t) => t.length > 2).slice(0, 4);
    if (covered.length >= 2) p3 = `Your posting puts weight on ${list(covered)}. ${contraction ? "That's" : 'That is'} where most of my recent work sits.`;
  }
  if (!p3 && cv.hardSkills.length) {
    p3 = `${contraction ? "I'm" : 'I am'} most comfortable working with ${list(cv.hardSkills.slice(0, 4))}, and ${contraction ? "I'd" : 'I would'} bring that to ${company} from the first week.`;
  }

  const close =
    tone === 'warm'
      ? `I'd love to talk about how I could help ${company}. Thank you for reading, and I look forward to hearing from you.`
      : tone === 'direct'
        ? `I'm available to talk whenever suits you. Thank you.`
        : `I would welcome the chance to discuss how I can contribute to ${company}. Thank you for your time and consideration.`;

  return [p1, p2, p3, close].filter(Boolean).join('\n\n');
}

export const greeting = (cv: CvData) => (cv.coverLetter?.recipient?.trim() ? `Dear ${cv.coverLetter.recipient.trim()},` : 'Dear Hiring Manager,');
export const signoff = (cv: CvData) => (cv.coverLetter?.tone === 'warm' ? 'Best regards,' : cv.coverLetter?.tone === 'direct' ? 'Regards,' : 'Sincerely,');

export function coverToText(cv: CvData): string {
  const body = (cv.coverLetter?.body ?? '').trim();
  return `${greeting(cv)}\n\n${body}\n\n${signoff(cv)}\n${fullName(cv)}\n`;
}

/** Lines of `[bracketed]` text the user still has to fill in. */
export const unresolvedBrackets = (body: string) => body.match(/\[[^\]]{1,30}\]/g) ?? [];
