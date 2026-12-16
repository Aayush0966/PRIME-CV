import type { CvData } from '@/types/CvData';
import { cvSchema } from '../schema';
import { ImportError } from './pdf-text';
import type { ParseReport } from './parse-text';

/**
 * LinkedIn's own "Get a copy of your data" export: a ZIP of CSV files. This path
 * is exact (no guessing) because the columns are labelled. Everything is read in
 * the browser.
 */

/** RFC 4180 style CSV reader that tolerates quoted newlines and a BOM. */
export function parseCsv(text: string): Array<Record<string, string>> {
  const src = text.replace(/^﻿/, '');
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let quoted = false;
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (quoted) {
      if (ch === '"') {
        if (src[i + 1] === '"') { cell += '"'; i++; } else quoted = false;
      } else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ',') { row.push(cell); cell = ''; }
    else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && src[i + 1] === '\n') i++;
      row.push(cell); cell = '';
      if (row.some((c) => c.trim())) rows.push(row);
      row = [];
    } else cell += ch;
  }
  row.push(cell);
  if (row.some((c) => c.trim())) rows.push(row);
  if (rows.length < 2) return [];
  const head = rows[0].map((h) => h.trim().toLowerCase());
  return rows.slice(1).map((r) => Object.fromEntries(head.map((h, i) => [h, (r[i] ?? '').trim()])));
}

const MAX_FILES = 80;
const MAX_UNZIPPED = 25 * 1024 * 1024;

export async function readLinkedInFiles(files: File[]): Promise<Record<string, string>> {
  const out: Record<string, string> = {};
  const add = (name: string, text: string) => { out[name.split('/').pop()!.toLowerCase()] = text; };
  for (const f of files.slice(0, MAX_FILES)) {
    if (/\.zip$/i.test(f.name)) {
      if (f.size > 40 * 1024 * 1024) throw new ImportError('That ZIP is larger than 40 MB.');
      const { unzipSync, strFromU8 } = await import('fflate');
      let entries: Record<string, Uint8Array>;
      try {
        entries = unzipSync(new Uint8Array(await f.arrayBuffer()), { filter: (e) => /\.csv$/i.test(e.name) && e.originalSize < MAX_UNZIPPED });
      } catch {
        throw new ImportError('Could not open that ZIP file.');
      }
      for (const [name, data] of Object.entries(entries)) add(name, strFromU8(data));
    } else if (/\.csv$/i.test(f.name)) {
      add(f.name, await f.text());
    }
  }
  if (!Object.keys(out).length) throw new ImportError('No CSV files found. Choose the ZIP LinkedIn emailed you, or its Profile.csv and Positions.csv.');
  return out;
}

const pick = (r: Record<string, string>, ...keys: string[]) => {
  for (const k of keys) if (r[k]) return r[k];
  return '';
};

/** "Mar 2020" / "2020" / "03/2020" -> "Mar 2020" */
const fmtDate = (s: string) => {
  const t = s.trim();
  if (!t) return '';
  const m = t.match(/^(\d{1,2})\/(\d{4})$/);
  if (m) return `${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][Number(m[1]) - 1] ?? ''} ${m[2]}`.trim();
  return t;
};
const period = (a: string, b: string) => {
  const s = fmtDate(a);
  const e = fmtDate(b);
  return s || e ? `${s || ''} – ${e || (s ? 'Present' : '')}`.trim() : '';
};

const bulletsFrom = (text: string) => {
  const t = text.replace(/\r/g, '').trim();
  if (!t) return [];
  const lines = t.split('\n').map((l) => l.replace(/^[\s•\-*–]+/, '').trim()).filter(Boolean);
  const items = lines.length > 1 ? lines : (t.match(/[^.!?]+[.!?]+(?:\s|$)/g) ?? [t]).map((s) => s.trim());
  return items.filter((s) => s.length >= 8).slice(0, 8).map((s) => s.slice(0, 500));
};

export function parseLinkedInCsvs(files: Record<string, string>): ParseReport {
  const get = (name: string) => parseCsv(files[name] ?? '');
  const warnings: string[] = [];
  const profile = get('profile.csv')[0] ?? {};
  const positions = get('positions.csv');
  const education = get('education.csv');
  const skills = get('skills.csv');
  const certs = get('certifications.csv');
  const langs = get('languages.csv');
  const projects = get('projects.csv');
  const honors = get('honors.csv');
  const emails = get('email addresses.csv');
  const phones = get('phonenumbers.csv');

  if (!files['profile.csv']) warnings.push('Profile.csv was not included, so your name and headline are missing.');
  if (!files['positions.csv']) warnings.push('Positions.csv was not included, so there is no work experience.');

  const email = (emails.find((e) => /^yes$/i.test(e['primary'] ?? '')) ?? emails[0])?.['email address'] ?? '';
  const websites = (profile['websites'] ?? '').replace(/[[\]]/g, '').split(',').map((w) => w.replace(/^[A-Z_]+:/, '').trim()).filter(Boolean);

  const cv = cvSchema.parse({
    profile: {
      firstName: profile['first name'] ?? '',
      lastName: profile['last name'] ?? '',
      jobTitle: profile['headline'] ?? '',
      about: (profile['summary'] ?? '').replace(/\s+/g, ' ').slice(0, 2500),
    },
    contact: {
      email,
      phone: phones[0]?.['number'] ?? '',
      address: pick(profile, 'geo location', 'address'),
      linkedin: '',
      portfolio: websites[0] ?? '',
    },
    hardSkills: skills.map((s) => s['name']).filter(Boolean).slice(0, 40),
    experience: positions.slice(0, 20).map((p) => ({
      company: pick(p, 'company name'),
      title: pick(p, 'title'),
      period: period(pick(p, 'started on'), pick(p, 'finished on')),
      achievements: bulletsFrom(pick(p, 'description')),
    })),
    education: education.slice(0, 10).map((e) => ({
      institution: pick(e, 'school name'),
      degree: pick(e, 'degree name'),
      period: period(pick(e, 'start date'), pick(e, 'end date')),
    })),
    certifications: certs.slice(0, 15).map((c) => ({ title: pick(c, 'name'), issuer: pick(c, 'authority'), year: (pick(c, 'started on').match(/\d{4}/) ?? [''])[0] })),
    languages: langs.slice(0, 10).map((l) => ({ name: pick(l, 'name'), level: pick(l, 'proficiency') })),
    projects: projects.slice(0, 10).map((p) => ({ title: pick(p, 'title'), description: pick(p, 'description'), technologies: [], projectUrl: pick(p, 'url'), githubUrl: '', period: period(pick(p, 'started on'), pick(p, 'finished on')) })),
    awards: honors.slice(0, 10).map((h) => ({ title: pick(h, 'title'), year: (pick(h, 'issued on').match(/\d{4}/) ?? [''])[0] })),
  }) as CvData;

  return {
    cv,
    found: {
      name: Boolean(cv.profile.firstName),
      title: Boolean(cv.profile.jobTitle),
      email: Boolean(email),
      summary: Boolean(cv.profile.about),
      jobs: cv.experience.length,
      education: cv.education.length,
      skills: cv.hardSkills.length,
      projects: cv.projects.length,
      languages: cv.languages.length,
      certifications: cv.certifications?.length ?? 0,
    },
    warnings,
  };
}
