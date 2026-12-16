'use client';

import { useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { ArrowDownUp, Check, Plus, Sparkles, TriangleAlert } from 'lucide-react';
import { useCv } from '@/context/CvContext';
import { Button } from '@/components/ui/button';
import { Field } from '@/components/ui/field';
import { Input, Textarea } from '@/components/ui/input';
import { matchJob } from '@/lib/cv/analyze';
import { aiAvailable, aiTailor, type TailorResult } from '@/lib/cv/ai-client';
import { cn } from '@/lib/utils/utils';
import { Group, StepHeader, aiError } from '../kit';
import type { StepId } from '../steps';

const numbersIn = (s: string) => s.match(/\d[\d,.]*%?/g) ?? [];

/** A suggestion that introduces a figure the original did not have must be checked by the person. */
function newFigures(original: string[], suggested: string[]) {
  const known = new Set(original.flatMap(numbersIn));
  return suggested.flatMap(numbersIn).filter((n) => !known.has(n));
}

export default function TailorStep({ go }: { go: (s: StepId) => void }) {
  const { cv, update, undo } = useCv();
  const target = cv.target ?? { company: '', role: '', description: '' };
  const [aiOn, setAiOn] = useState(false);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<TailorResult | null>(null);
  const [applied, setApplied] = useState<Set<string>>(new Set());

  useEffect(() => {
    aiAvailable().then(setAiOn);
  }, []);

  const setTarget = (patch: Partial<typeof target>) => update((prev) => ({ target: { ...(prev.target ?? { company: '', role: '', description: '' }), ...patch } }));

  const ready = target.description.trim().length >= 80;
  const match = useMemo(() => (ready ? matchJob(cv, target.description) : null), [cv, target.description, ready]);

  const mark = (key: string) => setApplied((s) => new Set(s).add(key));
  const done = (msg: string) => toast.success(msg, { action: { label: 'Undo', onClick: () => undo() } });

  const addSkill = (term: string) => {
    const label = term.replace(/\b\w/g, (m) => m.toUpperCase());
    if (!cv.hardSkills.some((s) => s.toLowerCase() === term.toLowerCase())) update({ hardSkills: [...cv.hardSkills, label] });
  };

  // Deterministic: put the skills the posting mentions first. Nothing is added or removed.
  const jdWords = useMemo(() => ` ${target.description.toLowerCase().replace(/[^a-z0-9+#./\s-]/g, ' ')} `, [target.description]);
  const reordered = useMemo(() => {
    const hit = (s: string) => jdWords.includes(` ${s.toLowerCase()} `) || jdWords.includes(` ${s.toLowerCase()}, `);
    return [...cv.hardSkills.filter(hit), ...cv.hardSkills.filter((s) => !hit(s))];
  }, [cv.hardSkills, jdWords]);
  const orderChanged = ready && reordered.join('|') !== cv.hardSkills.join('|');

  const run = async () => {
    setBusy(true);
    setApplied(new Set());
    try {
      const r = await aiTailor({
        description: target.description,
        company: target.company || undefined,
        role: target.role || undefined,
        jobTitle: cv.profile.jobTitle,
        summary: cv.profile.about,
        skills: cv.hardSkills,
        experience: cv.experience.slice(0, 8).map((e) => ({ title: e.title, company: e.company, bullets: e.achievements.filter(Boolean) })),
      });
      setResult(r);
    } catch (e) {
      aiError(e);
    } finally {
      setBusy(false);
    }
  };

  const applySummary = () => {
    if (!result) return;
    update({ profile: { ...cv.profile, about: result.summary } });
    mark('summary');
    done('Summary updated');
  };
  const applySkills = (skills: string[], key: string) => {
    update({ hardSkills: skills });
    mark(key);
    done('Skills reordered');
  };
  const applyJob = (i: number) => {
    if (!result) return;
    update((prev) => ({ experience: prev.experience.map((e, idx) => (idx === i ? { ...e, achievements: result.experience[i].bullets } : e)) }));
    mark(`exp${i}`);
    done('Bullets updated');
  };
  const applyAll = () => {
    if (!result) return;
    update((prev) => ({
      profile: { ...prev.profile, about: result.summary },
      hardSkills: result.skills,
      experience: prev.experience.map((e, idx) => (result.experience[idx] ? { ...e, achievements: result.experience[idx].bullets } : e)),
    }));
    setApplied(new Set(['summary', 'skills', ...result.experience.map((_, i) => `exp${i}`)]));
    done('Applied all suggestions');
  };

  return (
    <div>
      <StepHeader title="Tailor to a job" description="Paste a posting to see how well your CV covers it, then adjust it honestly. Nothing here adds skills or jobs you do not have." />
      <div className="space-y-5">
        <Group title="The job">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Company" htmlFor="t-company" optional>
              <Input id="t-company" value={target.company} onChange={(e) => setTarget({ company: e.target.value })} placeholder="Acme Corp" />
            </Field>
            <Field label="Role" htmlFor="t-role" optional>
              <Input id="t-role" value={target.role} onChange={(e) => setTarget({ role: e.target.value })} placeholder="Senior Frontend Engineer" />
            </Field>
          </div>
          <Field label="Job description" htmlFor="t-jd" className="mt-4" hint="Also used by the cover letter step.">
            <Textarea id="t-jd" rows={8} value={target.description} onChange={(e) => setTarget({ description: e.target.value })} placeholder="Paste the job posting here" />
          </Field>
          {target.description.trim().length > 0 && !ready && <p className="mt-2 text-[13px] text-muted-foreground">Paste a longer posting for a useful result.</p>}
        </Group>

        {match && (
          <Group title="How well your CV covers it" description="Based on the key terms the posting repeats. Computed in your browser.">
            <p className="text-[15px]">
              <span className="font-display text-4xl font-semibold tabular tracking-tight">{match.score}%</span>{' '}
              <span className="text-muted-foreground">of {match.total} key terms already on your CV</span>
            </p>

            {match.missing.length > 0 && (
              <div className="mt-4">
                <p className="mb-1.5 text-[13px] font-medium">Not on your CV yet <span className="font-normal text-muted-foreground">(click to add as a skill, only if it is true)</span></p>
                <div className="flex flex-wrap gap-1.5">
                  {match.missing.map((t) => (
                    <button key={t} onClick={() => addSkill(t)} className="inline-flex items-center gap-1 rounded-md border border-dashed border-input px-2 py-1 text-[13px] text-muted-foreground transition-colors hover:border-primary hover:bg-accent hover:text-accent-foreground">
                      <Plus className="h-3 w-3" />{t}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {match.matched.length > 0 && (
              <div className="mt-4">
                <p className="mb-1.5 text-[13px] font-medium">Already covered</p>
                <div className="flex flex-wrap gap-1.5">
                  {match.matched.map((t) => <span key={t} className="rounded-md bg-success/12 px-2 py-1 text-[13px] text-success">{t}</span>)}
                </div>
              </div>
            )}

            {orderChanged && (
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-muted/50 p-3.5">
                <p className="text-[13px]"><span className="font-medium">Put the skills this job mentions first.</span> <span className="text-muted-foreground">Reorders only; nothing is added or removed.</span></p>
                <Button variant="secondary" size="sm" onClick={() => applySkills(reordered, 'skills-local')}><ArrowDownUp /> Reorder skills</Button>
              </div>
            )}
          </Group>
        )}

        <Group
          title="Rewrite for this job"
          description={aiOn ? 'AI drafts a tailored summary and bullets from your real experience. You review every change before it is applied.' : undefined}
        >
          {aiOn ? (
            <>
              <Button onClick={run} loading={busy} disabled={!ready || cv.experience.length + cv.hardSkills.length === 0}>
                {!busy && <Sparkles />} {result ? 'Tailor again' : 'Tailor my CV with AI'}
              </Button>
              {!ready && <p className="mt-2 text-[13px] text-muted-foreground">Paste the job description first.</p>}
              <p className="mt-2 text-[12px] text-muted-foreground">Sends your summary, skills and job bullets plus the posting to the AI provider. Your name and contact details are not sent.</p>
            </>
          ) : (
            <p className="text-[13px] text-muted-foreground">AI rewriting is switched off on this server. The keyword check and skill reordering above work without it. Set <code className="rounded bg-muted px-1 py-0.5 text-[12px]">ANTHROPIC_API_KEY</code> or <code className="rounded bg-muted px-1 py-0.5 text-[12px]">GEMINI_API_KEY</code> to enable it.</p>
          )}
        </Group>

        {result && (
          <div className="space-y-4 animate-fade-up" aria-live="polite">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-xl font-semibold">Suggestions</h2>
              <Button size="sm" onClick={applyAll}>Apply all</Button>
            </div>

            {result.notes.length > 0 && (
              <ul className="space-y-1.5 rounded-lg border border-border bg-muted/40 p-3.5 text-[13px]">
                {result.notes.map((n, i) => <li key={i} className="flex gap-2"><TriangleAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-foreground" />{n}</li>)}
              </ul>
            )}

            <Suggestion title="Summary" applied={applied.has('summary')} onApply={applySummary} disabled={result.summary.trim() === cv.profile.about.trim()}>
              <Diff before={cv.profile.about || '(empty)'} after={result.summary} />
            </Suggestion>

            {result.skills.join('|') !== cv.hardSkills.join('|') && (
              <Suggestion title="Skill order" applied={applied.has('skills')} onApply={() => applySkills(result.skills, 'skills')}>
                <p className="text-[13px] text-muted-foreground">Most relevant first:</p>
                <p className="mt-1 text-[14px]">{result.skills.slice(0, 12).join(', ')}{result.skills.length > 12 ? '…' : ''}</p>
              </Suggestion>
            )}

            {result.experience.map((e, i) => {
              const orig = cv.experience[i];
              if (!orig) return null;
              const before = orig.achievements.filter(Boolean);
              if (e.bullets.join('|') === before.join('|')) return null;
              const fresh = newFigures(before, e.bullets);
              const placeholders = e.bullets.some((b) => /\[[^\]]{1,20}\]/.test(b));
              return (
                <Suggestion key={i} title={`${orig.title || 'Role'}${orig.company ? ` · ${orig.company}` : ''}`} applied={applied.has(`exp${i}`)} onApply={() => applyJob(i)}>
                  {(fresh.length > 0 || placeholders) && (
                    <p className="mb-2 flex gap-2 rounded-md bg-accent px-2.5 py-1.5 text-[12.5px] text-accent-foreground">
                      <TriangleAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      {fresh.length > 0 ? `Contains figures not in your original (${[...new Set(fresh)].slice(0, 4).join(', ')}). Check they are true. ` : ''}
                      {placeholders ? 'Fill in the [bracketed] numbers or rewrite the line.' : ''}
                    </p>
                  )}
                  <Diff before={before.map((b) => `• ${b}`).join('\n')} after={e.bullets.map((b) => `• ${b}`).join('\n')} />
                </Suggestion>
              );
            })}
          </div>
        )}

        <p className="text-[13px] text-muted-foreground">
          Next: <button className="font-medium text-primary underline-offset-2 hover:underline" onClick={() => go('cover')}>write a cover letter for this job</button>.
        </p>
      </div>
    </div>
  );
}

function Suggestion({ title, applied, onApply, disabled, children }: { title: string; applied: boolean; onApply: () => void; disabled?: boolean; children: React.ReactNode }) {
  return (
    <section className={cn('rounded-xl border bg-surface p-4 shadow-xs sm:p-5', applied ? 'border-success/40' : 'border-border')}>
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="text-[14px] font-semibold">{title}</h3>
        {applied ? (
          <span className="inline-flex items-center gap-1 text-[13px] font-medium text-success"><Check className="h-4 w-4" /> Applied</span>
        ) : (
          <Button size="sm" variant="secondary" onClick={onApply} disabled={disabled}>Apply</Button>
        )}
      </div>
      {children}
    </section>
  );
}

function Diff({ before, after }: { before: string; after: string }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <div>
        <p className="mb-1 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">Now</p>
        <p className="whitespace-pre-line rounded-md bg-muted/60 p-2.5 text-[13px] leading-relaxed text-muted-foreground">{before}</p>
      </div>
      <div>
        <p className="mb-1 text-[11px] font-medium uppercase tracking-wide text-success">Suggested</p>
        <p className="whitespace-pre-line rounded-md border border-success/30 bg-success/5 p-2.5 text-[13px] leading-relaxed">{after}</p>
      </div>
    </div>
  );
}
