'use client';

import { useMemo } from 'react';
import { AlertCircle, ArrowRight, Check, Info } from 'lucide-react';
import { useCv } from '@/context/CvContext';
import { Button } from '@/components/ui/button';
import { analyzeCv, type Check as CheckT } from '@/lib/cv/analyze';
import { cn } from '@/lib/utils/utils';
import { Group, StepHeader } from '../kit';
import type { StepId } from '../steps';

const ICON = { fix: AlertCircle, improve: Info, ok: Check } as const;
const TONE = { fix: 'text-destructive', improve: 'text-accent-foreground', ok: 'text-success' } as const;

export default function ReviewStep({ go, onExport }: { go: (s: StepId) => void; onExport: () => void }) {
  const { cv } = useCv();
  const analysis = useMemo(() => analyzeCv(cv), [cv]);
  const open = analysis.checks.filter((c) => c.severity !== 'ok');
  const done = analysis.checks.filter((c) => c.severity === 'ok');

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

        <Group title="Applying for a specific job?" description="Paste the posting to see which of its key terms your CV covers, get tailored wording, and write a cover letter.">
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" onClick={() => go('tailor')}>Tailor to a job</Button>
            <Button variant="ghost" onClick={() => go('cover')}>Write a cover letter</Button>
          </div>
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
