import type { CvData } from '@/types/CvData';
import { parseCv } from './schema';

/**
 * Local persistence. Everything a guest does is stored in this browser only.
 * Keys are versioned so a future schema change can migrate instead of crash.
 */
const CV_KEY = 'primecv:cv:v2';
const LEGACY_CV_KEY = 'cvData';
const TEMPLATE_KEY = 'primecv:template:v2';
const LEGACY_TEMPLATE_KEY = 'template';
const PREFS_KEY = 'primecv:prefs:v1';

export interface Prefs {
  /** Export layout: A4 pages or one continuous page. */
  layout: 'a4' | 'single';
  /** Dismissed one-time hints. */
  seen: string[];
}

const defaultPrefs: Prefs = { layout: 'a4', seen: [] };

const hasWindow = () => typeof window !== 'undefined';

export function loadCv(): CvData | null {
  if (!hasWindow()) return null;
  try {
    const raw = localStorage.getItem(CV_KEY) ?? localStorage.getItem(LEGACY_CV_KEY);
    if (!raw) return null;
    const parsed = parseCv(JSON.parse(raw));
    return parsed.ok ? parsed.data : null;
  } catch {
    return null;
  }
}

export function saveCv(cv: CvData): boolean {
  if (!hasWindow()) return false;
  try {
    localStorage.setItem(CV_KEY, JSON.stringify(cv));
    return true;
  } catch {
    // Quota exceeded or storage disabled (private mode): the in-memory CV still works.
    return false;
  }
}

export function loadTemplateId(): number {
  if (!hasWindow()) return 0;
  const raw = localStorage.getItem(TEMPLATE_KEY) ?? localStorage.getItem(LEGACY_TEMPLATE_KEY);
  const n = raw ? parseInt(raw, 10) : 0;
  return Number.isFinite(n) && n > 0 ? n : 0;
}

export function saveTemplateId(id: number) {
  if (!hasWindow()) return;
  try {
    if (id > 0) localStorage.setItem(TEMPLATE_KEY, String(id));
    else localStorage.removeItem(TEMPLATE_KEY);
  } catch {
    /* ignore */
  }
}

export function loadPrefs(): Prefs {
  if (!hasWindow()) return defaultPrefs;
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    return raw ? { ...defaultPrefs, ...JSON.parse(raw) } : defaultPrefs;
  } catch {
    return defaultPrefs;
  }
}

export function savePrefs(p: Prefs) {
  if (!hasWindow()) return;
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(p));
  } catch {
    /* ignore */
  }
}

export function clearLocal() {
  if (!hasWindow()) return;
  [CV_KEY, LEGACY_CV_KEY, TEMPLATE_KEY, LEGACY_TEMPLATE_KEY].forEach((k) => localStorage.removeItem(k));
}
