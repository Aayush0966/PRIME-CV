'use client';

import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Clipboard, FileText, FileType2, PenLine, Sparkles, TriangleAlert, Type } from 'lucide-react';
import { useCv } from '@/context/CvContext';
import { Button } from '@/components/ui/button';
import { Field } from '@/components/ui/field';
import { Input, Textarea } from '@/components/ui/input';
import { aiAvailable, aiCover } from '@/lib/cv/ai-client';
import { TONES, coverToText, draftCoverLetter, unresolvedBrackets, type CoverTone } from '@/lib/cv/cover';
import { exportCoverDocx, exportCoverPdf, exportCoverText } from '@/lib/cv/export';
import { fullName } from '@/lib/cv/format';
import { cn } from '@/lib/utils/utils';
import { Group, StepHeader, aiError } from '../kit';
import type { StepId } from '../steps';

const EMPTY = { recipient: '', tone: 'professional' as CoverTone, body: '' };

export default function CoverStep({ go }: { go: (s: StepId) => void }) {
  const { cv, update } = useCv();
  const letter = cv.coverLetter ?? EMPTY;
  const target = cv.target ?? { company: '', role: '', description: '' };
  const [aiOn, setAiOn] = useState(false);
  const [aiBusy, setAiBusy] = useState(false);
  const [busy, setBusy] = useState<string | null>(null);

  useEffect(() => {
    aiAvailable().then(setAiOn);
  }, []);

  const setLetter = (patch: Partial<typeof letter>) => update((prev) => ({ coverLetter: { ...EMPTY, ...(prev.coverLetter ?? {}), ...patch } }));
  const setTarget = (patch: Partial<typeof target>) => update((prev) => ({ target: { company: '', role: '', description: '', ...(prev.target ?? {}), ...patch } }));

  const words = (letter.body.match(/\S+/g) ?? []).length;
  const open = unresolvedBrackets(letter.body);
  const hasJd = target.description.trim().length >= 80;

  const draftLocal = () => {
    if (letter.body.trim() && !window.confirm('Replace the current letter with a new draft? You can undo this with Ctrl+Z.')) return;
    setLetter({ body: draftCoverLetter(cv, letter.tone) });
  };

  const draftAi = async () => {
    setAiBusy(true);
    try {
      const text = await aiCover({
        tone: letter.tone,
        name: fullName(cv),
        jobTitle: cv.profile.jobTitle,
        company: target.company || undefined,
        role: target.role || undefined,
        recipient: letter.recipient || undefined,
        description: hasJd ? target.description : undefined,
        summary: cv.profile.about,
        skills: cv.hardSkills.slice(0, 15),
        experience: cv.experience.slice(0, 3).map((e) => ({ title: e.title, company: e.company, bullets: e.achievements.filter(Boolean).slice(0, 5) })),
      });
      setLetter({ body: text });
    } catch (e) {
      aiError(e);
    } finally {
      setAiBusy(false);
    }
  };

  const run = async (key: string, fn: () => Promise<void> | void, ok?: string) => {
    setBusy(key);
    try {
      await fn();
      if (ok) toast.success(ok);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Export failed.');
    } finally {
      setBusy(null);
    }
  };

  return (
    <div>
      <StepHeader title="Cover letter" description="A short letter that goes with your CV. Start from a draft built from your own experience, then make it yours." />
      <div className="space-y-5">
        <Group title="Who it is for">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Company" htmlFor="c-company" optional>
              <Input id="c-company" value={target.company} onChange={(e) => setTarget({ company: e.target.value })} placeholder="Acme Corp" />
            </Field>
            <Field label="Role" htmlFor="c-role" optional>
              <Input id="c-role" value={target.role} onChange={(e) => setTarget({ role: e.target.value })} placeholder={cv.profile.jobTitle || 'Role you are applying for'} />
            </Field>
            <Field label="Addressed to" htmlFor="c-to" optional hint="Leave empty for “Dear Hiring Manager”.">
              <Input id="c-to" value={letter.recipient} onChange={(e) => setLetter({ recipient: e.target.value })} placeholder="Ms Okafor" />
            </Field>
          </div>

          <div className="mt-4">
            <p id="tone-label" className="mb-1.5 text-[13px] font-medium">Tone</p>
            <div role="radiogroup" aria-labelledby="tone-label" className="grid grid-cols-3 gap-2">
              {TONES.map((t) => (
                <button
                  key={t.id}
                  role="radio"
                  aria-checked={letter.tone === t.id}
                  onClick={() => setLetter({ tone: t.id })}
                  className={cn('rounded-lg border px-3 py-2 text-left transition-colors', letter.tone === t.id ? 'border-primary bg-accent' : 'border-border hover:border-foreground/30')}
                >
                  <span className="block text-[13.5px] font-medium">{t.label}</span>
                  <span className="hidden text-xs text-muted-foreground sm:block">{t.hint}</span>
                </button>
              ))}
            </div>
          </div>

          {!hasJd && (
            <p className="mt-4 text-[13px] text-muted-foreground">
              Tip: add the job posting under <button className="font-medium text-primary underline-offset-2 hover:underline" onClick={() => go('tailor')}>Tailor to a job</button> and the letter will speak to what they ask for.
            </p>
          )}
        </Group>

        <Group>
          <div className="flex flex-wrap items-center gap-2">
            <Button variant={letter.body ? 'secondary' : 'default'} onClick={draftLocal}><PenLine /> {letter.body ? 'Redraft from my CV' : 'Draft from my CV'}</Button>
            {aiOn && (
              <Button variant="soft" onClick={draftAi} loading={aiBusy}>
                {!aiBusy && <Sparkles />} Write with AI
              </Button>
            )}
          </div>
          {aiOn && <p className="mt-2 text-[12px] text-muted-foreground">AI writing sends your name, summary, skills and recent bullets plus the job posting to the AI provider.</p>}

          <Field label="Letter" htmlFor="c-body" className="mt-4" action={<span className="text-xs tabular text-muted-foreground">{words} words{words > 0 && (words < 150 || words > 280) ? ' · aim for 180 to 250' : ''}</span>}>
            <Textarea id="c-body" rows={15} value={letter.body} onChange={(e) => setLetter({ body: e.target.value })} placeholder="Press “Draft from my CV”, or write your own. Separate paragraphs with a blank line." />
          </Field>

          {open.length > 0 && (
            <p className="mt-3 flex gap-2 rounded-md bg-accent px-3 py-2 text-[13px] text-accent-foreground" role="status">
              <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />
              Fill in {open.slice(0, 3).join(', ')}{open.length > 3 ? ' and more' : ''} before sending.
            </p>
          )}
        </Group>

        <Group title="Download">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <Button disabled={!letter.body.trim()} loading={busy === 'pdf'} onClick={() => run('pdf', () => exportCoverPdf(cv), 'PDF downloaded')}><FileText /> PDF</Button>
            <Button variant="secondary" disabled={!letter.body.trim()} loading={busy === 'docx'} onClick={() => run('docx', () => exportCoverDocx(cv), 'Word file downloaded')}><FileType2 /> Word</Button>
            <Button variant="secondary" disabled={!letter.body.trim()} onClick={() => run('txt', () => exportCoverText(cv))}><Type /> Text</Button>
            <Button variant="secondary" disabled={!letter.body.trim()} onClick={() => run('copy', () => navigator.clipboard.writeText(coverToText(cv)), 'Copied to clipboard')}><Clipboard /> Copy</Button>
          </div>
        </Group>
      </div>
    </div>
  );
}
