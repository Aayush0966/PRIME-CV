import { ROLE_CATEGORIES } from '@/lib/cv/roles';

export const examples = [
  ['designer', 'product-designer', 'Design', '7'],
  ['developer', 'frontend', 'Development', '6'],
  ['business', 'operations', 'Operations', '8'],
].map(([category, id, label, template]) => ({
  label,
  template,
  role: category + ':' + id,
  preset: ROLE_CATEGORIES.find((c) => c.id === category)!.specializations.find((s) => s.id === id)!,
}));

// One stop per chapter. Distances are in paper-width units (sheet width = 2).
export const scenes = [
  {
    label: 'Free CV builder',
    title: 'Your story,',
    accent: 'on paper.',
    body: 'Build a CV around the job you want. Start with a role, edit live and download your PDF for free.',
    orbit: -0.24,
    tilt: 0.21,
    roll: -0.14,
    zoom: 1,
    spread: 0,
    fan: 0,
    send: 0,
    light: 0,
  },
  {
    label: 'Role presets',
    title: 'Start with',
    accent: 'your role.',
    body: 'Try a role below. The title, skills and suggested experience change with it.',
    orbit: 0.32,
    tilt: -0.08,
    roll: 0.06,
    zoom: 1.12,
    spread: 0,
    fan: 0,
    send: 0,
    light: 0.5,
  },
  {
    label: 'Sections',
    title: 'Lead with',
    accent: 'your best work.',
    body: 'Add projects, skills and experience separately. Move your strongest entry to the top of its section.',
    orbit: 0.56,
    tilt: 0.25,
    roll: 0.03,
    zoom: 0.87,
    spread: 1,
    fan: 0,
    send: 0,
    light: 1,
  },
  {
    label: 'Live preview',
    title: 'See it as',
    accent: 'you type.',
    body: 'Try a name on this sample. In the editor, you’ll also see where each A4 page ends.',
    orbit: 0,
    tilt: 0,
    roll: 0,
    zoom: 1.19,
    spread: 0,
    fan: 0,
    send: 0,
    light: 0.85,
  },
  {
    label: 'Templates',
    title: 'One CV,',
    accent: 'eight layouts.',
    body: 'Switch templates without retyping. Compare the real layouts below, from a single column to a portfolio with a photo.',
    orbit: -0.18,
    tilt: 0.1,
    roll: 0,
    zoom: 0.83,
    spread: 0,
    fan: 1,
    send: 0,
    light: 0.4,
  },
  {
    label: 'Export',
    title: 'Ready to',
    accent: 'apply?',
    body: 'Check your CV for missing details, then download a PDF, Word file or plain text. No account required.',
    orbit: 0.13,
    tilt: 0.14,
    roll: 0.08,
    zoom: 0.93,
    spread: 0,
    fan: 0,
    send: 1,
    light: 0,
  },
];

export function frame(progress: number) {
  const t = Math.min(1, Math.max(0, progress)) * (scenes.length - 1);
  const i = Math.min(Math.floor(t), scenes.length - 2);
  const a = t - i,
    k = a * a * (3 - 2 * a);
  const mix = (key: Exclude<keyof (typeof scenes)[number], 'label' | 'title' | 'accent' | 'body'>) =>
    scenes[i][key] * (1 - k) + scenes[i + 1][key] * k;
  return {
    orbit: mix('orbit'),
    tilt: mix('tilt'),
    roll: mix('roll'),
    zoom: mix('zoom'),
    spread: mix('spread'),
    fan: mix('fan'),
    send: mix('send'),
    light: mix('light'),
  };
}
