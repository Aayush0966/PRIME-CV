/**
 * Template catalog (metadata only, safe to import from server code).
 * Ids are stable: they are stored in localStorage and used in /print/[id].
 */
export interface TemplateMeta {
  id: number;
  name: string;
  /** One honest sentence about who it suits. */
  blurb: string;
  /** Role category ids this template is a strong fit for. */
  fits: string[];
  layout: 'Single column' | 'Two columns';
  /** Shows a photo if one is provided. */
  photo: boolean;
}

export const TEMPLATES: TemplateMeta[] = [
  { id: 6, name: 'Stack', blurb: 'Skills and links first, projects with their stack inline. Built for engineers.', fits: ['developer', 'data', 'student'], layout: 'Single column', photo: false },
  { id: 1, name: 'Developer', blurb: 'Plain, dense and predictable. Passes every applicant tracking system.', fits: ['developer', 'data', 'student'], layout: 'Single column', photo: false },
  { id: 7, name: 'Studio', blurb: 'Editorial layout with a big name and a selected-work section for portfolios.', fits: ['designer', 'marketing'], layout: 'Two columns', photo: true },
  { id: 4, name: 'Creative', blurb: 'A colour banner and a tinted sidebar for roles where personality helps.', fits: ['designer', 'marketing'], layout: 'Two columns', photo: false },
  { id: 8, name: 'Executive', blurb: 'Serif, calm, restrained. Suits management, finance and operations.', fits: ['business', 'product', 'data', 'student'], layout: 'Single column', photo: false },
  { id: 2, name: 'Modern', blurb: 'Navy sidebar with contact and skills, main column for experience.', fits: ['business', 'product', 'marketing'], layout: 'Two columns', photo: true },
  { id: 3, name: 'Minimalist', blurb: 'Centered header and generous space. Works for almost any field.', fits: ['student', 'business', 'product', 'marketing', 'designer', 'developer', 'data'], layout: 'Single column', photo: false },
  { id: 5, name: 'Formal CV', blurb: 'Traditional biodata with personal details, for regions and roles that expect them.', fits: ['business', 'student'], layout: 'Single column', photo: true },
];

export const templateById = (id: number) => TEMPLATES.find((t) => t.id === id);

/** Templates ordered for a role category: best fits first. */
export function templatesForCategory(categoryId?: string): TemplateMeta[] {
  if (!categoryId) return TEMPLATES;
  const score = (t: TemplateMeta) => {
    const i = t.fits.indexOf(categoryId);
    return i === -1 ? 99 : i;
  };
  // Stable sort: fits-first, original catalog order within each group.
  return [...TEMPLATES]
    .map((t, idx) => ({ t, idx }))
    .sort((a, b) => (score(a.t) === 99 ? 1 : 0) - (score(b.t) === 99 ? 1 : 0) || a.idx - b.idx)
    .map((x) => x.t);
}
