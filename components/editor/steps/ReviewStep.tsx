'use client';

import { useMemo, useState } from 'react';
import { AlertCircle, ArrowRight, Check, Info, Plus } from 'lucide-react';
import { useCv } from '@/context/CvContext';
import { Button } from '@/components/ui/button';
import { Field } from '@/components/ui/field';
import { Textarea } from '@/components/ui/input';
import { analyzeCv, matchJob, type Check as CheckT, type JobMatch } from '@/lib/cv/analyze';
import { cn } from '@/lib/utils/utils';
import { Group, StepHeader } from '../kit';
import type { StepId } from '../steps';

const ICON = { fix: AlertCircle, improve: Info, ok: Check } as const;
const TONE = { fix: 'text-destructive', improve: 'text-accent-foreground', ok: 'text-success' } as const;

export default function ReviewStep({ go, onExport }: { go: (s: StepId) => void; onExport: () => void }) {
  const { cv, update } = useCv();
  const analysis = useMemo(() => analyzeCv(cv), [cv]);
  const [jd, setJd] = useState('');
  const [match, setMatch] = useState<JobMatch | null>(null);
  const open = analysis.checks.filter((c) => c.severity !== 'ok');
  const done = analysis.checks.filter((c) => c.severity === 'ok');

  const addSkill = (term: string) => {
    const label = term.replace(/\b\w/g, (m) => m.toUpperCase());
    if (!cv.hardSkills.some((s) => s.toLowerCase() === term.toLowerCase())) update({ hardSkills: [...cv.hardSkills, label] });
    setMatch((m) => (m ? { ...m, matched: [...m.matched, term], missing: m.missing.filter((x) => x !== term) } : m));
  };

  return (
    <div>
      <StepHeader title="Review" description="A quick check for gaps, clarity and applicant tracking systems. It runs in your browser; nothing is uploaded." />
      <div className="space-y-5">
        <Group>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-5xl font-semibold tabular tracking-tight">{analysis.score}</span>
              <span className="text-sm text-muted-foreground">/ 100 CV health</span>
            </div>
            <Button onClick={onExport}>Download CV <ArrowRight /></Button>
          </div>
          <p className="mt-2 text-[13px] text-muted-foreground">
            {open.length === 0 ? 'Nothing left to fix. Ready to send.' : `${open.length} thing${open.length > 1 ? 's' : ''} worth a look.`} This score checks structure, not the quality of your career.
          </p>

          {open.length > 0 && (
            <ul className="mt-5 divide-y divide-border rounded-lg border border-border">
              {open.map((c) => <CheckRow key={c.id} c={c} go={go} />)}
            </ul>
          )}
          {done.length > 0 && (
            <details className="mt-4 text-[13px]">
              <summary className="cursor-pointer text-muted-foreground hover:text-foreground">{done.length} checks passed</summary>
              <ul className="mt-2 space-y-1.5">
                {done.map((c) => <li key={c.id} className="flex items-center gap-2 text-muted-foreground"><Check className="h-3.5 w-3.5 text-success" />{c.title}</li>)}
              </ul>
            </details>
          )}
        </Group>

        <Group title="Match a job description" description="Paste a posting to see which of its key terms your CV already mentions. Tailor honestly: add only skills you have.">
          <Field label="Job description" htmlFor="jd">
            <Textarea id="jd" rows={7} value={jd} onChange={(e) => setJd(e.target.value)} placeholder="Paste the job posting here" />
          </Field>
          <div className="mt-3 flex items-center gap-3">
            <Button variant="secondary" disabled={jd.trim().length < 80} onClick={() => setMatch(matchJob(cv, jd))}>Compare with my CV</Button>
            {jd.trim().length > 0 && jd.trim().length < 80 && <span className="text-[13px] text-muted-foreground">Paste a longer posting for a useful result.</span>}
          </div>
          {match && (
            <div className="mt-5 space-y-4 animate-fade-up">
              <p className="text-[15px]"><span className="font-display text-3xl font-semibold tabular">{match.score}%</span> <span className="text-muted-foreground">of {match.total} key terms found</span></p>
              {match.missing.length > 0 && (
                <div>
                  <p className="mb-1.5 text-[13px] font-medium">Not on your CV yet <span className="font-normal text-muted-foreground">(click to add as a skill, only if true)</span></p>
                  <div className="flex flex-wrap gap-1.5">
                    {match.missing.map((t) => (
                      <button key={t} onClick={() => addSkill(t)} className="inline-flex items-center gap-1 rounded-md border border-dashed border-input px-2 py-1 text-[13px] text-muted-foreground transition-colors hover:border-primary hover:bg-accent hover:text-accent-foreground"><Plus className="h-3 w-3" />{t}</button>
                    ))}
                  </div>
                </div>
              )}
              {match.matched.length > 0 && (
                <div>
                  <p className="mb-1.5 text-[13px] font-medium">Already covered</p>
                  <div className="flex flex-wrap gap-1.5">
                    {match.matched.map((t) => <span key={t} className="rounded-md bg-success/12 px-2 py-1 text-[13px] text-success">{t}</span>)}
                  </div>
                </div>
              )}
            </div>
          )}
        </Group>
      </div>
    </div>
  );
}

function CheckRow({ c, go }: { c: CheckT; go: (s: StepId) => void }) {
  const Icon = ICON[c.severity];
  return (
    <li className="flex items-start gap-3 px-4 py-3">
      <Icon className={cn('mt-0.5 h-4 w-4 shrink-0', TONE[c.severity])} aria-label={c.severity === 'fix' ? 'Fix' : 'Improve'} />
      <div className="min-w-0 flex-1">
        <p className="text-[14px] font-medium">{c.title}</p>
        {c.detail && <p className="text-[13px] text-muted-foreground">{c.detail}</p>}
      </div>
      {c.step && <Button variant="ghost" size="sm" onClick={() => go(c.step as StepId)}>Go</Button>}
    </li>
  );
}
