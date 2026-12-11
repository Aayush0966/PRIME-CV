/**
 * Provider-agnostic text generation. Uses Anthropic when ANTHROPIC_API_KEY is
 * set, otherwise Gemini when GEMINI_API_KEY is set. Prompts are built on the
 * server from validated fields, so this is never an open proxy for arbitrary
 * prompts.
 */

export const aiEnabled = () => Boolean(process.env.ANTHROPIC_API_KEY || process.env.GEMINI_API_KEY);

const SYSTEM =
  'You are an expert CV and resume editor. You write concise, specific, honest CV copy in plain text. ' +
  'Never invent employers, degrees, dates or certifications. When a result needs a number you do not have, ' +
  'write it as a bracketed placeholder such as [30%] so the user must replace it. ' +
  'Do not use buzzwords such as "passionate", "synergy", "results-driven" or "go-getter". Output only what is asked, with no preface.';

export async function generate(prompt: string, maxTokens = 500, timeoutMs = 25_000): Promise<string> {
  if (process.env.ANTHROPIC_API_KEY) {
    const res = await fetch(process.env.AI_ANTHROPIC_URL || 'https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: process.env.ANTHROPIC_MODEL || 'claude-haiku-5-5',
        max_tokens: maxTokens,
        system: SYSTEM,
        messages: [{ role: 'user', content: prompt }],
      }),
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!res.ok) throw new Error(`Anthropic ${res.status}`);
    const json = await res.json();
    return (json?.content ?? []).map((b: { text?: string }) => b.text ?? '').join('').trim();
  }

  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error('not_configured');
  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM }] },
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: { maxOutputTokens: maxTokens, temperature: 0.7 },
    }),
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!res.ok) throw new Error(`Gemini ${res.status}`);
  const json = await res.json();
  return (json?.candidates?.[0]?.content?.parts ?? []).map((p: { text?: string }) => p.text ?? '').join('').trim();
}

/** Strip anything that could smuggle instructions or break the prompt layout. */
export const clean = (s: unknown, max = 400) =>
  String(s ?? '')
    .replace(/[\u0000-\u001f\u007f]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
