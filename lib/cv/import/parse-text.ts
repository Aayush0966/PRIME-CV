import type { CvData } from '@/types/CvData';
import { cvSchema } from '../schema';

/**
 * Heuristic CV text parser. It reads lines (from a PDF or pasted text), finds
 * labelled sections, and turns each into CV fields. It never invents anything:
 * if it cannot tell, the field stays empty and the person fixes it in the editor.
 */

export interface ParseReport {
  cv: CvData;
  found: { name: boolean; title: boolean; email: boolean; summary: boolean; jobs: number; education: number; skills: number; projects: number; languages: number; certifications: number };
  warnings: string[];
}

type SectionKey = 'summary' | 'experience' | 'education' | 'skills' | 'projects' | 'certifications' | 'languages' | 'awards' | 'contact' | 'ignore';

const SECTION_NAMES: Record<SectionKey, string[]> = {
  summary: ['summary', 'profile', 'about', 'about me', 'professional summary', 'profile summary', 'objective', 'career objective', 'personal statement', 'career summary'],
  experience: ['experience', 'work experience', 'professional experience', 'employment', 'employment history', 'work history', 'career history', 'relevant experience', 'professional background'],
  education: ['education', 'education and training', 'education & training', 'academic background', 'academic qualifications', 'qualifications', 'academics'],
  skills: ['skills', 'technical skills', 'core skills', 'key skills', 'top skills', 'skills & tools', 'skills and tools', 'tools & technologies', 'technologies', 'core competencies', 'competencies', 'expertise', 'areas of expertise', 'tech stack'],
  projects: ['projects', 'selected projects', 'personal projects', 'key projects', 'side projects', 'notable projects'],
  certifications: ['certifications', 'licenses & certifications', 'licenses and certifications', 'certificates', 'courses', 'training', 'certifications & courses'],
  languages: ['languages'],
  awards: ['awards', 'honors', 'honours', 'honors-awards', 'honors & awards', 'awards & honors', 'awards and honors', 'achievements'],
  contact: ['contact', 'contact info', 'contact information', 'personal details', 'personal information', 'details'],
  ignore: ['references', 'interests', 'hobbies', 'volunteering', 'volunteer experience', 'publications', 'additional information', 'extras'],
};

const HEADER_LOOKUP = new Map<string, SectionKey>();
for (const [key, names] of Object.entries(SECTION_NAMES) as Array<[SectionKey, string[]]>) for (const n of names) HEADER_LOOKUP.set(n, key);

const EXTRA_ALIASES: Array<[string, SectionKey]> = [
  ['selected work', 'projects'], ['portfolio', 'projects'], ['featured work', 'projects'], ['case studies', 'projects'],
  ['recognition', 'awards'], ['tools & craft', 'skills'], ['core strengths', 'skills'], ['strengths', 'skills'], ['tools & software', 'skills'],
  ['professional strengths', 'skills'], ['academic qualification', 'education'], ['certifications & awards', 'certifications'], ['certifications and awards', 'certifications'],
  ['personal profile', 'summary'], ['executive summary', 'summary'], ['professional profile', 'summary'], ['declaration', 'ignore'],
];
for (const [n, k] of EXTRA_ALIASES) HEADER_LOOKUP.set(n, k);

/** Last word of a heading -> section, for headings we have not listed (title case or caps only). */
const NOUN_TO_SECTION: Record<string, SectionKey> = {
  experience: 'experience', history: 'experience', education: 'education', qualification: 'education', qualifications: 'education', background: 'education',
  skills: 'skills', strengths: 'skills', competencies: 'skills', expertise: 'skills', tools: 'skills', software: 'skills', technologies: 'skills', craft: 'skills',
  projects: 'projects', certifications: 'certifications', certificates: 'certifications', courses: 'certifications', licenses: 'certifications', training: 'certifications',
  languages: 'languages', awards: 'awards', honors: 'awards', honours: 'awards', recognition: 'awards', achievements: 'awards',
  summary: 'summary', profile: 'summary', objective: 'summary', about: 'summary', details: 'contact', contact: 'contact',
  references: 'ignore', interests: 'ignore', hobbies: 'ignore',
};

/** "S K I L L S" or "C E R T I F I C AT I O N S": tracked-out capitals extract as separate letters. */
const isLetterSpaced = (t: string) => {
  const toks = t.split(/\s+/);
  return toks.length >= 4 && toks.filter((x) => x.length <= 2).length / toks.length >= 0.75 && /^[A-Z&\s]+$/.test(t);
};

const sectionOf = (line: string): SectionKey | null => {
  const t = line.replace(/[\t\uE000]/g, ' ').replace(/\s+/g, ' ').trim();
  if (t.length > 60 || /[.@,;\d]/.test(t)) return null;
  const spaced = isLetterSpaced(t);
  const despaced = spaced ? t.replace(/\s+/g, '').toLowerCase() : '';
  if (spaced) {
    for (const [name, key] of HEADER_LOOKUP) if (name.replace(/[\s]/g, '') === despaced.replace(/[\s]/g, '')) return key;
    for (const noun of Object.keys(NOUN_TO_SECTION)) if (despaced.endsWith(noun) && despaced.length <= 34) return NOUN_TO_SECTION[noun];
    return null;
  }
  if (t.length > 36) return null;
  const norm = t.toLowerCase().replace(/[:•|]+$/g, '').trim();
  const exact = HEADER_LOOKUP.get(norm);
  if (exact) return exact;
  // Fuzzy: short heading in CAPS or Title Case whose last word names a section.
  const words = norm.split(' ');
  const shape = t === t.toUpperCase() || t.split(' ').every((w) => /^[A-Z&]/.test(w) || ['and', 'of', '&'].includes(w.toLowerCase()));
  if (shape && words.length <= 3 && NOUN_TO_SECTION[words[words.length - 1]] && !TITLE_WORDS.test(t)) return NOUN_TO_SECTION[words[words.length - 1]];
  return null;
};

// ---------------------------------------------------------------- patterns

const MONTH = '(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\\.?';
const DATE = `(?:${MONTH}\\s+)?(?:19|20)\\d{2}|\\d{1,2}/(?:19|20)\\d{2}`;
const END = `(?:${DATE}|Present|Current|Now|Today|Ongoing|Till date|To date)`;
const RANGE_RE = new RegExp(`\\(?\\b(${DATE})\\s*(?:-|–|—|to|until)\\s*(${END})\\b\\)?`, 'i');
const DURATION_RE = /\(?\s*\d+\s*(?:years?|yrs?|months?|mos?)(?:\s+\d+\s*(?:months?|mos?))?\s*\)?/gi;
const YEAR_RE = /\b(?:19|20)\d{2}\b/;
const BULLET_RE = /^\s*[•◦▪▫●○■□‣⁃∙·*\-–—▸►➤✓✔]\s*/;
const EMAIL_RE = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/;
const LINKEDIN_RE = /(?:https?:\/\/)?(?:[a-z]{2,3}\.)?linkedin\.com\/(?:in|pub)\/[\w\-%.]+\/?/i;
const GITHUB_RE = /(?:https?:\/\/)?(?:www\.)?github\.com\/[\w\-.]+\/?/i;
const URL_RE = /(?:https?:\/\/[^\s)]+|www\.[^\s)]+|\b[a-z0-9-]+\.(?:com|io|dev|me|net|org|co|app|design|tech|xyz|ai|studio|page|site|blog|work)\b(?:\/[^\s)]*)?)/i;
const PHONE_RE = /(?:\+|00)?\(?\d[\d\s().-]{7,}\d/;

const TITLE_WORDS = /\b(engineer|developer|designer|manager|analyst|intern|internship|lead|director|consultant|specialist|architect|officer|associate|assistant|coordinator|scientist|administrator|executive|founder|co-founder|head|president|vp|researcher|technician|strategist|writer|editor|producer|owner|advisor|supervisor|programmer|tester|qa|sre|devops|freelance|freelancer|teacher|lecturer|representative|accountant|recruiter|marketer|operator)\b/i;
const INSTITUTION_RE = /\b(university|college|institute|school|academy|polytechnic|universität|université|universidad|faculty|conservatory|iit|nit|mit)\b/i;
const DEGREE_RE = /\b(bachelor|master|b\.?\s?sc|m\.?\s?sc|b\.?\s?a\.?|m\.?\s?a\.?|b\.?\s?eng|m\.?\s?eng|b\.?\s?tech|m\.?\s?tech|b\.?\s?e\.?|mba|ph\.?\s?d|doctor|diploma|degree|associate|certificate|baccalaur|high school|a-levels?|gcse|bca|mca|bba)\b/i;
const LEVEL_RE = /\b(native|bilingual|fluent|proficient|professional|conversational|beginner|intermediate|advanced|basic|elementary|limited|full|working|mother tongue|c1|c2|b1|b2|a1|a2)\b/i;
const SOFT_RE = /\b(communication|leadership|teamwork|collaboration|mentoring|mentorship|problem[- ]solving|time management|adaptab\w+|creativ\w+|critical thinking|stakeholder\w*|presentation\w*|negotiation|empathy|ownership|decision[- ]making|public speaking|coaching|facilitation)\b/i;

const clean = (s: string) => s.replace(/\t/g, ' ').replace(/\s{2,}/g, ' ').trim();
const isBullet = (s: string) => BULLET_RE.test(s);
const stripBullet = (s: string) => s.replace(BULLET_RE, '').trim();
const isLone = (s: string) => /^[•◦▪▫●○■□‣⁃∙·*\-–—▸►➤✓✔]$/.test(s.trim());

function titleCase(s: string) {
  if (s !== s.toUpperCase()) return s;
  return s
    .toLowerCase()
    .replace(/(^|[\s/(-])([a-z])/g, (_, a, b) => a + b.toUpperCase())
    .replace(/\b(Ui|Ux|Qa|Ai|Ml|Sre|Devops|It|Hr|Seo|Vp|Cto|Ceo|Cfo|Coo|Cio|Ios)\b/g, (m) => m.toUpperCase().replace('DEVOPS', 'DevOps'));
}

const looksLikeName = (s: string) => {
  const t = clean(s);
  if (t.length < 3 || t.length > 44 || /[\d@:/]/.test(t)) return false;
  const words = t.split(' ');
  if (words.length < 2 || words.length > 4) return false;
  if (sectionOf(t)) return false;
  if (TITLE_WORDS.test(t) && words.length > 2) return false;
  return words.every((w) => /^[\p{L}][\p{L}'’.-]*$/u.test(w));
};

// ------------------------------------------------------------------ parser

export function parseCvLines(rawLines: string[], nameHint?: string): ParseReport {
  const warnings: string[] = [];
  const plain = (l: string) => l.replace(/\uE000/g, ' ');
  // Lines keep the soft-gap marker so the skills parser can split chips; everything else reads plain text.
  const lines = rawLines
    .map((l) => l.replace(/\u00a0/g, ' ').trim())
    .filter((l) => l && !isLone(l) && !/^(page\s+\d+(\s+of\s+\d+)?|\d+\s*\/\s*\d+|curriculum vitae|r[eé]sum[eé]|cv)$/i.test(plain(l)));
  const plines = lines.map(plain);

  // --- name and title
  let nameIdx = -1;
  const hint = nameHint && looksLikeName(nameHint) ? clean(nameHint) : '';
  const oneWord = nameHint && /^[\p{Lu}][\p{L}'’-]+$/u.test(clean(nameHint)) ? clean(nameHint) : '';
  if (hint) nameIdx = plines.findIndex((l) => clean(l).startsWith(hint));
  else if (oneWord) {
    // Studio-style layouts stack the first and last name on separate lines.
    const i = plines.findIndex((l) => clean(l) === oneWord);
    if (i >= 0 && /^[\p{Lu}][\p{L}'’-]+$/u.test(clean(plines[i + 1] ?? ''))) {
      plines.splice(i, 2, `${oneWord} ${clean(plines[i + 1])}`);
      lines.splice(i, 2, plines[i]);
      nameIdx = i;
    }
  }
  if (nameIdx === -1) nameIdx = plines.findIndex((l, i) => i < 30 && looksLikeName(l.split('\t')[0]));
  const nameLine = nameIdx >= 0 ? clean(plines[nameIdx].split('\t')[0]) : hint;
  const nameParts = titleCase(nameLine).split(' ').filter(Boolean);
  // Middle initials ("John A. Smith") stay with the first name.
  let split = 1;
  while (split < nameParts.length - 1 && /^[\p{L}]\.?$/u.test(nameParts[split])) split++;
  const firstName = nameParts.slice(0, split).join(' ');
  const lastName = nameParts.slice(split).join(' ');

  // Split into sections.
  const sections: Record<SectionKey, string[]> = { summary: [], experience: [], education: [], skills: [], projects: [], certifications: [], languages: [], awards: [], contact: [], ignore: [] };
  const pre: string[] = [];
  let current: SectionKey | null = null;
  lines.forEach((line, li) => {
    const key = sectionOf(line);
    if (key) { current = key; return; }
    // In sidebar-first layouts the name block sits between sections; it ends the sidebar section before it.
    if (li === nameIdx) current = null;
    (current ? sections[current] : pre).push(line);
  });

  for (const k of Object.keys(sections) as SectionKey[]) if (k !== 'skills') sections[k] = sections[k].map(plain);
  const preP = pre.map(plain);
  const all = plines.join('\n').replace(/(linkedin\.com\/in\/[\w%.-]*-)[ \t]*\n[ \t]*([\w%.-]+)/i, '$1$2');
  const headLines = [...preP, ...sections.contact];

  // --- contact
  const emailMatch = all.match(EMAIL_RE);
  const email = emailMatch?.[0] ?? '';
  const withoutEmail = all.replace(EMAIL_RE, ' ');
  const linkedin = withoutEmail.match(LINKEDIN_RE)?.[0].replace(/^https?:\/\//i, '') ?? '';
  const github = withoutEmail.match(GITHUB_RE)?.[0].replace(/^https?:\/\//i, '') ?? '';
  const rest = withoutEmail.replace(LINKEDIN_RE, ' ').replace(GITHUB_RE, ' ');
  const otherUrl = [...rest.matchAll(new RegExp(URL_RE.source, 'gi'))].map((m) => m[0]).find((u) => !/linkedin|github/i.test(u) && !/\.(js|ts|net)$/i.test(u)) ?? '';
  const phone = [...headLines.join('\n').matchAll(new RegExp(PHONE_RE.source, 'g'))]
    .map((m) => m[0].trim())
    .find((p) => { const d = p.replace(/\D/g, ''); return d.length >= 9 && d.length <= 15 && !RANGE_RE.test(p); }) ?? '';
  const CITY_RE = /^[\p{Lu}][\p{L} .'’-]+,\s*[\p{L} .'’-]+(?:,\s*[\p{L} .'’-]+)?$/u;
  const STREET_RE = /^\d+[A-Za-z]?\s+[\p{L}0-9 .'’-]+,\s*[\p{L} .'’-]+(?:,\s*[\p{L}0-9 .'’-]+)?$/u;
  const addressLine = headLines
    .flatMap((l) => l.split(/\s+[•·|]\s+|\t/))
    .map((l) => clean(l).replace(/^(?:address|location|city|based in)\s*[:\-]\s*/i, ''))
    .find((t) => (CITY_RE.test(t) || STREET_RE.test(t)) && !TITLE_WORDS.test(t) && t.length < 80 && !looksLikeName(t) && !sectionOf(t) && !EMAIL_RE.test(t)) ?? '';

  let jobTitle = '';
  if (nameIdx >= 0) {
    for (let i = nameIdx + 1; i < Math.min(plines.length, nameIdx + 4); i++) {
      const t = clean(plines[i]);
      if (!t || t.length < 4 || /^curriculum vitae|^r[eé]sum[eé]$/i.test(t) || sectionOf(t) || EMAIL_RE.test(t) || URL_RE.test(t) || PHONE_RE.test(t) || RANGE_RE.test(t) || t.length > 90 || t === addressLine.trim()) continue;
      if (/^[\p{Lu}][\p{L} .'’-]+,\s*[\p{L} .'’-]+$/u.test(t) && !TITLE_WORDS.test(t)) continue;
      jobTitle = titleCase(t.split(/\s[|·•@]\s|\s—\s|\s+at\s+/)[0]);
      break;
    }
  }

  // --- summary
  let about = clean(sections.summary.join(' '));
  if (!about) {
    const intro = preP.filter((l) => l.length > 70 && !EMAIL_RE.test(l));
    about = clean(intro.join(' '));
  }

  // --- experience / education / etc.
  const experience = parseExperience(sections.experience, warnings);
  const education = parseEducation(sections.education);
  const { hard, soft } = parseSkills([...sections.skills]);
  const languages = parseLanguages(sections.languages);
  const CERT_RE = /certif|licen[cs]e|course|nanodegree|specialization|\b(aws|azure|gcp|google cloud|pmp|scrum|itil|cka|ckad|comptia|cissp)\b/i;
  const AWARD_RE = /\b(award|prize|scholarship|honou?rs?|winner|dean'?s list|hackathon|fellowship)\b/i;
  const merged = (xs: string[]) => {
    const out: string[] = [];
    for (const l of xs.map(stripBullet).map(clean).filter(Boolean)) {
      if (out.length && /^[·•|,–—-]?\s*(?:19|20)\d{2}(?:\s*[–—-]\s*(?:(?:19|20)\d{2}|present))?$/i.test(l)) out[out.length - 1] += ' ' + l.replace(/^[·•|,–—-]\s*/, '');
      // A narrow sidebar wraps "Pragmatic Product Management" onto two lines; a lone Capitalised word is the tail.
      else if (out.length && /^[A-Z][a-z]{3,}$/.test(l) && out[out.length - 1].split(' ').length >= 2 && !/[.,]$/.test(out[out.length - 1])) out[out.length - 1] += ' ' + l;
      else out.push(l);
    }
    return out.filter((l) => l.length > 2);
  };
  const certLines = merged(sections.certifications);
  const awardLines = merged(sections.awards);
  const toCert = [...certLines.filter((l) => !(AWARD_RE.test(l) && !CERT_RE.test(l))), ...awardLines.filter((l) => CERT_RE.test(l) && !AWARD_RE.test(l))];
  const toAward = [...awardLines.filter((l) => !(CERT_RE.test(l) && !AWARD_RE.test(l))), ...certLines.filter((l) => AWARD_RE.test(l) && !CERT_RE.test(l))];
  const tidy = (l: string) => l.replace(YEAR_RE, '').replace(/[()·,–-]+\s*$/g, '').replace(/\s+[·|,]\s*$/g, '').trim();
  const certifications = toCert.slice(0, 15).map((l) => {
    const [title, ...issuer] = tidy(l).split(/\s[-–—·|]\s|,\s+(?=[A-Z])/);
    return { title: title.trim(), issuer: issuer.join(', ').trim(), year: l.match(YEAR_RE)?.[0] ?? '' };
  });
  const awards = toAward.slice(0, 12).map((l) => ({ title: tidy(l), year: l.match(YEAR_RE)?.[0] ?? '' }));
  const projects = parseProjects(sections.projects);

  if (!experience.length && !education.length) warnings.push('No clear Experience or Education sections were found. Check the result carefully.');
  if (!nameLine) warnings.push('Could not tell which line is your name.');

  const cv = cvSchema.parse({
    profile: { firstName, lastName, jobTitle, about: about.slice(0, 2500) },
    contact: { email, phone, address: clean(addressLine), linkedin, github, portfolio: otherUrl.replace(/^https?:\/\//i, ''), website: '' },
    hardSkills: hard,
    softSkills: soft,
    experience,
    education,
    projects,
    certifications,
    languages,
    awards,
  }) as CvData;

  return {
    cv,
    found: {
      name: Boolean(nameLine),
      title: Boolean(jobTitle),
      email: Boolean(email),
      summary: Boolean(about),
      jobs: experience.length,
      education: education.length,
      skills: hard.length + soft.length,
      projects: projects.length,
      languages: languages.length,
      certifications: certifications.length,
    },
    warnings,
  };
}

// -------------------------------------------------------------- experience

const CONNECTORS = new Set('a an and as at by for from in into of on or per the to with via using while that which across over than'.split(' '));
const titleScore = (s: string) => (TITLE_WORDS.test(s) ? 1 : 0);

function splitHeader(text: string): [string, string] {
  const parts = text.split(/\s+(?:[·|@•]|—|–|-)\s+|\s+at\s+|,\s+(?=[A-Z])/).map((p) => p.trim()).filter(Boolean);
  if (parts.length >= 2) {
    const [a, b] = [parts[0], parts.slice(1).join(', ')];
    return titleScore(b) > titleScore(a) ? [b, a] : [a, b];
  }
  return [text.trim(), ''];
}

function parseExperience(lines: string[], warnings: string[]) {
  const dateIdx: number[] = [];
  lines.forEach((l, i) => { if (RANGE_RE.test(l)) dateIdx.push(i); });
  if (!dateIdx.length) {
    if (lines.length) warnings.push('Work experience was found but its dates could not be read, so jobs were not split up.');
    return [];
  }

  const headerLike = (l: string) => {
    const t = clean(l);
    // Wrapped bullet text starts in lowercase; a heading never does.
    return t.length > 1 && t.length <= 72 && !isBullet(l) && !/[.!?]$/.test(t) && !RANGE_RE.test(t) && t.split(' ').length <= 9 && !/^[a-z(]/.test(t);
  };

  // Pass 1: where does each entry's header start?
  const plans = dateIdx.map((d, k) => {
    const lineRest = clean(lines[d].replace(RANGE_RE, ' ').replace(DURATION_RE, ' ').replace(/[·|•–—-]+\s*$/g, '').replace(/^[·|•–—\-,\s]+/, ''));
    const floor = k === 0 ? 0 : dateIdx[k - 1] + 1;
    const before: number[] = [];
    // When the header shares a line with the date there is nothing to look for above it.
    const maxBefore = lineRest ? 0 : 2;
    for (let i = d - 1; i >= floor && before.length < maxBefore; i--) {
      if (!headerLike(lines[i])) break;
      before.unshift(i);
    }
    return { d, lineRest, before };
  });

  // The line after a date may hold the company (title and date on one line, company beneath).
  const entries = plans.map((p, k) => {
    const nextStart = k + 1 < plans.length ? (plans[k + 1].before[0] ?? plans[k + 1].d) : lines.length;
    const pieces = [...p.before.map((i) => clean(lines[i])), ...(p.lineRest ? [p.lineRest] : [])];
    let bodyStart = p.d + 1;
    if (pieces.length === 1 && !splitHeader(pieces[0])[1] && bodyStart < nextStart && headerLike(lines[bodyStart]) && !isBullet(lines[bodyStart])) {
      pieces.push(clean(lines[bodyStart]));
      bodyStart++;
    }

    let title = '';
    let company = '';
    if (pieces.length >= 2) {
      let [a, b] = pieces.length === 2 ? [pieces[0], pieces[1]] : [pieces[pieces.length - 2], pieces[pieces.length - 1]];
      const li = DURATION_RE.test(lines[p.d]); // LinkedIn prints "(2 years 3 months)" and lists the company first
      DURATION_RE.lastIndex = 0;
      if (titleScore(b) > titleScore(a)) [a, b] = [b, a];
      else if (titleScore(a) === titleScore(b) && li) [a, b] = [b, a];
      title = a; company = b;
      // "Title · Company" on a single piece alongside a separate location line is rare; keep simple.
    } else if (pieces.length === 1) {
      [title, company] = splitHeader(pieces[0]);
    }

    const m = lines[p.d].match(RANGE_RE);
    const period = m ? clean(m[0].replace(/[()]/g, '')).replace(/\s*(?:-|–|—|to|until)\s*/i, ' – ') : '';

    // Body
    let body = lines.slice(bodyStart, nextStart).map((l) => l.replace(/\t/g, ' ')).filter(Boolean);
    if (body.length && /^[\p{Lu}][\p{L} .'’-]+(?:,\s*[\p{L} .'’-]+){1,3}$/u.test(body[0]) && !isBullet(body[0]) && body[0].length < 60) body = body.slice(1); // location line
    if (body.length && /^(remote|hybrid|on-?site)$/i.test(body[0])) body = body.slice(1);
    company = company.replace(/,\s*[\p{Lu}][\p{L} .'’-]+,\s*[A-Z]{2}$/u, '').replace(/,\s*[A-Z]{2}$/, '');
    return { title: title.slice(0, 160), company: company.slice(0, 160), period, achievements: toBullets(body) };
  });

  return entries.filter((e) => e.title || e.company).slice(0, 20);
}

function toBullets(body: string[]): string[] {
  const out: string[] = [];
  let openBullet = false;
  for (const raw of body) {
    const line = clean(raw);
    if (!line) continue;
    if (isBullet(raw)) {
      out.push(stripBullet(line));
      openBullet = true;
      continue;
    }
    const prev = out[out.length - 1];
    const lastWord = (prev ?? '').split(' ').pop()?.toLowerCase().replace(/[^a-z]/g, '') ?? '';
    // A new item starts with a capital after a finished thought; a wrapped line continues in lowercase
    // or after a dangling connector ("... migration of 40 services to / Kubernetes").
    const dangling = /[,;:–—-]$/.test(prev ?? '') || CONNECTORS.has(lastWord);
    const continues = prev !== undefined && (/^[a-z(]/.test(line) ? !/[.!?]$/.test(prev) || openBullet : dangling);
    if (continues) out[out.length - 1] = `${prev} ${line}`;
    else { out.push(line); openBullet = false; }
  }
  // Prose descriptions (LinkedIn) read better as one achievement per sentence.
  const ABBREV = /(?:\be\.g|\bi\.e|\bvs|\betc|\bInc|\bLtd|\bCo|\bDr|\bMr|\bMs|\bSt|\bU\.S|\bapprox)\.$/;
  const sentences = (text: string) => {
    const parts: string[] = [];
    let start = 0;
    const re = /[.!?]\s+(?=[A-Z])/g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(text))) {
      const upto = text.slice(start, m.index + 1);
      if (ABBREV.test(upto) || upto.length < 25) continue;
      parts.push(upto.trim());
      start = m.index + m[0].length;
    }
    parts.push(text.slice(start).trim());
    return parts.length > 1 && parts[parts.length - 1].length < 25 ? [...parts.slice(0, -2), `${parts[parts.length - 2]} ${parts[parts.length - 1]}`] : parts;
  };
  const flat = out.flatMap((item) => (item.length > 90 ? sentences(item) : [item]));
  return flat.map((s) => s.replace(/\s+/g, ' ').trim()).filter((s) => s.length >= 8).slice(0, 10).map((s) => s.slice(0, 500));
}

// --------------------------------------------------------------- education

const INST_PHRASE = /((?:[\p{Lu}][\p{L}.'’&-]*\s+){0,4}?(?:University|College|Institute|School|Academy|Polytechnic|Faculty)(?:\s+of\s+(?:[\p{Lu}][\p{L}.'’-]*\s*){1,3})?)/u;
const TABLE_HEAD = /\b(year|institution|degree|gpa|grade|language|proficiency|qualification|board|university)\b/gi;
const isTableHeader = (l: string) => (l.match(TABLE_HEAD) ?? []).length >= 3 || /^language\s+proficiency$/i.test(l.trim());

const DEGREE_G = new RegExp(DEGREE_RE.source, 'gi');
/** True when a school word survives after the degree words ("High School Diploma" has none; "Delhi Public School BSc" does). */
const schoolBeyondDegree = (t: string) => INSTITUTION_RE.test(t.replace(DEGREE_G, ' '));

/** Splits one line that holds both a school and a degree. */
function splitInstDeg(text: string): { institution: string; degree: string; weak?: boolean } {
  const parts = text.split(/\s+[·|•–—]\s+|\s+-\s+|,\s+/).map((p) => p.trim()).filter(Boolean);
  const kind = (p: string) => (INSTITUTION_RE.test(p) && !DEGREE_RE.test(p) ? 'inst' : DEGREE_RE.test(p) && !schoolBeyondDegree(p) ? 'deg' : INSTITUTION_RE.test(p) ? 'both' : 'other');
  if (parts.length > 1) {
    const inst = parts.find((p) => kind(p) === 'inst');
    const deg = parts.filter((p) => p !== inst && kind(p) !== 'inst');
    if (!inst && parts.some((p) => kind(p) === 'both')) { /* fall through to single-part split */ } else
    if (inst || deg.length) return { institution: inst ?? '', degree: deg.join(', ') };
  }
  const t = parts[0] ?? text;
  if (kind(t) === 'both') {
    const di = t.search(DEGREE_RE);
    if (di > 0) return { institution: t.slice(0, di).trim(), degree: t.slice(di).trim().replace(/[-–—\s]+$/, '') };
    const m = t.match(INST_PHRASE);
    if (m && m.index !== undefined) return { institution: m[1].trim(), degree: (t.slice(0, m.index) + t.slice(m.index + m[1].length)).trim().replace(/^[-–—\s]+|[-–—\s]+$/g, '') };
  }
  if (kind(t) === 'inst' || kind(t) === 'both') return { institution: t, degree: '' };
  return { institution: '', degree: t, weak: kind(t) === 'other' };
}

function parseEducation(lines: string[]) {
  type Entry = { institution: string; degree: string; period: string; gpa: string };
  const entries: Entry[] = [];
  let cur: Entry = { institution: '', degree: '', period: '', gpa: '' };
  const empty = (e: Entry) => !e.institution && !e.degree && !e.period;
  const push = () => { if (!empty(cur)) entries.push(cur); cur = { institution: '', degree: '', period: '', gpa: '' }; };

  for (const raw of lines) {
    const line = clean(stripBullet(raw));
    if (!line || isTableHeader(line)) continue;
    const range = line.match(RANGE_RE)?.[0] ?? '';
    const years = range || (line.match(new RegExp(`${YEAR_RE.source}(?:\\s*(?:-|–|—)\\s*${YEAR_RE.source})?`))?.[0] ?? '');
    const text = clean(line.replace(RANGE_RE, ' ').replace(DURATION_RE, ' ').replace(/\(\s*\)/g, ' ').replace(/^[·|–—\s-]+|[·|–—\s-]+$/g, ''));
    const fmt = (y: string) => y.replace(/[()]/g, '').replace(/\s*(?:-|–|—)\s*/, ' – ');
    if (/\b(gpa|cgpa|grade|honou?rs?|distinction|first class)\b/i.test(text) && text.length < 60) { cur.gpa = text.slice(0, 40); continue; }
    if (!text || text === '-') { if (years) cur.period ||= fmt(years); continue; }

    const { institution, degree, weak } = splitInstDeg(text);
    // An unlabelled line only counts as a degree when it hangs off an entry already in progress
    // and has no degree yet; otherwise it is stray text from another column.
    if (weak && (cur.degree || !(cur.institution || cur.period))) continue;
    // A second school or second degree means a new entry (a degree listed before its school stays together).
    if (institution && cur.institution) push();
    if (degree && cur.degree && (institution || cur.institution)) push();
    else if (degree && cur.degree) push();
    if (institution) cur.institution = institution;
    if (degree) cur.degree = degree;
    if (years) cur.period ||= fmt(years);
  }
  push();
  return entries
    .filter((e) => e.institution || e.degree)
    .slice(0, 10)
    .map((e) => ({ institution: e.institution, degree: e.degree, period: e.period, ...(e.gpa ? { gpa: e.gpa } : {}) }));
}

// ------------------------------------------------------------------ skills

const techToken = (w: string) => /^[A-Z0-9]/.test(w) || /[a-z][A-Z]/.test(w) || /[+#.]/.test(w);
const gridLine = (raw: string, minTokens = 3) => {
  const t = clean(stripBullet(raw.replace(/[\t\uE000]/g, ' ')));
  const w = t.split(' ');
  return w.length >= minTokens && w.length <= 8 && !/[,;|:·]/.test(t) && w.every((x) => x.length <= 18 && !CONNECTORS.has(x.toLowerCase())) && w.filter(techToken).length / w.length >= 0.66;
};

function parseSkills(input: string[]) {
  // Chips laid out in a grid extract as space-separated words; split them only when several lines look like that.
  const grid = input.filter((l) => gridLine(l)).length >= 2;
  const lines = grid ? input.map((l) => (gridLine(l, 2) ? clean(stripBullet(l.replace(/[\t\uE000]/g, ' '))).split(' ').join(', ') : l)) : input;
  const hard: string[] = [];
  const soft: string[] = [];
  const seen = new Set<string>();
  for (const raw of lines) {
    let line = clean(stripBullet(raw.replace(/[\t\uE000]/g, ', ')));
    if (!line) continue;
    let forceSoft = false;
    const label = line.match(/^([A-Za-z][A-Za-z &/-]{2,28}):\s*(.+)$/) ?? line.match(/^(Technical|Tools|Languages|Frameworks|Working style|Soft skills|Core|Other)\s+(.+,.+)$/i);
    if (label) {
      forceSoft = /working style|soft|interpersonal|personal|people/i.test(label[1]);
      line = label[2];
    }
    for (const part of line.split(/[,;•·|]|\s{2,}|\s\/\s(?=[A-Z])/)) {
      const s = stripBullet(part.trim()).replace(/^[-–—]\s*/, '').replace(/\.$/, '');
      if (s.length < 2 || s.length > 40 || s.split(' ').length > 5) continue;
      if (/^\d+$/.test(s) || sectionOf(s)) continue;
      const k = s.toLowerCase();
      if (seen.has(k)) continue;
      seen.add(k);
      (forceSoft || SOFT_RE.test(s) ? soft : hard).push(s);
    }
  }
  return { hard: hard.slice(0, 40), soft: soft.slice(0, 20) };
}

function parseLanguages(lines: string[]) {
  const out: Array<{ name: string; level: string }> = [];
  for (const raw of lines) {
    const line = clean(stripBullet(raw.replace(/[\t\uE000]/g, ' ')));
    for (const part of line.split(/[,;]|\s[·|]\s/)) {
      const t = part.trim();
      if (!t || /^language\s+proficiency$/i.test(t)) continue;
      if (out.length && LEVEL_RE.test(t) && t.split(' ').length <= 3 && !/^[\p{Lu}][\p{L}]+\s*\(/u.test(t) && !out[out.length - 1].level) { out[out.length - 1].level = t; continue; }
      const m = t.match(/^([\p{Lu}][\p{L}]+(?: [\p{Lu}][\p{L}]+)?)\s*(?:[(:–—·|-]\s*)?(.*?)\)?$/u);
      if (!m) continue;
      let name = m[1];
      let rest2 = m[2];
      const sp = name.split(' ');
      if (sp.length === 2 && LEVEL_RE.test(sp[1])) { name = sp[0]; rest2 = `${sp[1]} ${rest2}`.trim(); }
      const level = rest2.trim();
      if (level && !LEVEL_RE.test(level) && level.length > 24) continue;
      out.push({ name, level: level.replace(/^[–—-]\s*/, '') });
    }
  }
  return out.slice(0, 10);
}

// ---------------------------------------------------------------- projects

function parseProjects(lines: string[]) {
  const out: Array<{ title: string; description: string; technologies: string[]; projectUrl: string; githubUrl: string; period: string }> = [];
  let cur: (typeof out)[number] | null = null;
  const flush = () => { if (cur && cur.title) out.push(cur); cur = null; };
  for (const raw of lines) {
    const line = clean(stripBullet(raw.replace(/\t/g, '  ')));
    if (!line) continue;
    const tech = line.match(/^(?:tech(?:nologies)?|stack|built with|tools)\s*[:\-]\s*(.+)$/i);
    const slashTech = line.split(/\s\/\s/).length >= 3 && line.length < 120 && !/[.!?]$/.test(line);
    if (cur && (tech || slashTech)) {
      cur.technologies = (tech ? tech[1] : line).split(/[,/·|]/).map((s) => s.trim()).filter(Boolean).slice(0, 15);
      continue;
    }
    const year = line.match(YEAR_RE)?.[0] ?? '';
    const looksTitle = line.length <= 70 && !/[.!?]$/.test(line) && !isBullet(raw);
    if (looksTitle && (!cur || cur.description)) {
      flush();
      cur = { title: clean(line.replace(YEAR_RE, '').replace(/[()–—-]+\s*$/g, '')), description: '', technologies: [], projectUrl: '', githubUrl: '', period: year };
      continue;
    }
    if (cur) {
      const gh = line.match(GITHUB_RE)?.[0];
      if (gh && !cur.githubUrl) cur.githubUrl = gh;
      cur.description = clean(`${cur.description} ${line}`).slice(0, 1200);
    }
  }
  flush();
  return out.slice(0, 12);
}
