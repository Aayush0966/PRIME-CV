export interface AiStatus { enabled: boolean }

let cached: Promise<boolean> | null = null;

/** Whether the server has an AI provider configured (cached per page load). */
export function aiAvailable(): Promise<boolean> {
  if (!cached) {
    cached = fetch('/api/ai')
      .then((r) => (r.ok ? r.json() : { enabled: false }))
      .then((j: AiStatus) => Boolean(j.enabled))
      .catch(() => false);
  }
  return cached;
}

async function call<T>(payload: unknown): Promise<T> {
  const res = await fetch('/api/ai', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json?.error || 'AI request failed');
  return json as T;
}

export const aiSummary = (p: { jobTitle: string; skills: string[]; seniority?: string; current?: string }) =>
  call<{ text: string }>({ task: 'summary', ...p }).then((r) => r.text);

export const aiBullets = (p: { jobTitle: string; company?: string; skills: string[]; current: string[] }) =>
  call<{ items: string[] }>({ task: 'bullets', ...p }).then((r) => r.items);

export const aiImprove = (text: string, kind: 'summary' | 'bullet' | 'project' = 'bullet') =>
  call<{ text: string }>({ task: 'improve', text, kind }).then((r) => r.text);

export interface TailorResult {
  summary: string;
  skills: string[];
  experience: Array<{ bullets: string[] }>;
  notes: string[];
}

export const aiTailor = (p: {
  description: string;
  company?: string;
  role?: string;
  jobTitle: string;
  summary: string;
  skills: string[];
  experience: Array<{ title: string; company: string; bullets: string[] }>;
}) => call<TailorResult>({ task: 'tailor', ...p });

export const aiCover = (p: {
  tone: 'professional' | 'warm' | 'direct';
  name: string;
  jobTitle: string;
  company?: string;
  role?: string;
  recipient?: string;
  description?: string;
  summary: string;
  skills: string[];
  experience: Array<{ title: string; company: string; bullets: string[] }>;
}) => call<{ text: string }>({ task: 'cover', ...p }).then((r) => r.text);

/** Turns raw CV text into structured data. Only used when the user opts in. */
export const aiStructure = (text: string) => call<{ cv: unknown }>({ task: 'structure', text }).then((r) => r.cv);
