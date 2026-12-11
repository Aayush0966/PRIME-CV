import type { CvData } from '@/types/CvData';

/** Strip protocol + trailing slash for display: https://github.com/a/ -> github.com/a */
export const prettyUrl = (url?: string) =>
  (url ?? '').trim().replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '');

/** Ensure a clickable href. */
export const toHref = (url?: string) => {
  const u = (url ?? '').trim();
  if (!u) return '';
  return /^(https?:|mailto:|tel:)/i.test(u) ? u : `https://${u}`;
};

export const fullName = (cv: CvData) =>
  `${cv.profile?.firstName ?? ''} ${cv.profile?.lastName ?? ''}`.trim();

export const fileSafeName = (cv: CvData) =>
  (fullName(cv) || 'cv').replace(/[^a-z0-9_-]+/gi, '_').replace(/^_+|_+$/g, '').toLowerCase() || 'cv';

/** Ordered, de-duplicated list of contact strings (display form). */
export function contactItems(cv: CvData, keys: Array<keyof CvData['contact']> = ['email', 'phone', 'address', 'linkedin', 'github', 'portfolio', 'website']) {
  const c = cv.contact ?? ({} as CvData['contact']);
  return keys
    .map((k) => {
      const v = (c[k] ?? '').toString().trim();
      return k === 'linkedin' || k === 'github' || k === 'portfolio' || k === 'website' ? prettyUrl(v) : v;
    })
    .filter(Boolean);
}
