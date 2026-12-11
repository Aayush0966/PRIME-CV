'use client';

import { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import { useCv } from '@/context/CvContext';
import { Field } from '@/components/ui/field';
import { Input, Textarea } from '@/components/ui/input';
import { bulletIdeasFor } from '@/lib/cv/roles';
import { aiBullets } from '@/lib/cv/ai-client';
import { AiButton, EntryList, StepHeader, aiError } from '../kit';
import type { CvData } from '@/types/CvData';

type Exp = CvData['experience'][number];

/**
 * Bullets are edited as plain lines. The text is kept in local state so pressing
 * Enter can create an empty line; only non-empty lines are committed to the CV.
 */
function BulletsEditor({ id, value, onChange, jobTitle, company, skills, ideas }: {
  id: string; value: string[]; onChange: (v: string[]) => void; jobTitle: string; company: string; skills: string[]; ideas: string[];
}) {
  const [text, setText] = useState(value.join('\n'));
  const [busy, setBusy] = useState(false);

  // Resync when the value changes from outside (AI, idea chips, undo).
  useEffect(() => {
    const current = text.split('\n').map((l) => l.trim()).filter(Boolean);
    if (current.join('\n') !== value.join('\n')) setText(value.join('\n'));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const commit = (t: string) => {
    setText(t);
    onChange(t.split('\n').map((l) => l.trim()).filter(Boolean));
  };

  const draft = async () => {
    setBusy(true);
    try {
      const items = await aiBullets({ jobTitle, company, skills, current: value });
      onChange(items);
    } catch (e) {
      aiError(e);
    } finally {
      setBusy(false);
    }
  };

  const unused = ideas.filter((i) => !value.includes(i)).slice(0, 4);

  return (
    <div>
      <Field
        label="Achievements"
        htmlFor={id}
        hint="One per line. Start with a verb, say what changed, add a number."
        action={<AiButton label={value.length ? 'Improve with AI' : 'Draft with AI'} onClick={draft} busy={busy} />}
      >
        <Textarea id={id} rows={6} value={text} onChange={(e) => commit(e.target.value)} />
      </Field>
      {unused.length > 0 && (
        <div className="mt-3">
          <p className="mb-1.5 text-xs text-muted-foreground">Ideas for your role. Click to add, then edit the numbers.</p>
          <div className="space-y-1.5">
            {unused.map((idea) => (
              <button
                key={idea}
                type="button"
                onClick={() => onChange([...value, idea])}
                className="flex w-full items-start gap-2 rounded-lg border border-dashed border-input px-3 py-2 text-left text-[13px] leading-snug text-muted-foreground transition-colors hover:border-primary hover:bg-accent hover:text-accent-foreground"
              >
                <Plus className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                {idea}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function ExperienceStep() {
  const { cv, update } = useCv();
  const ideas = bulletIdeasFor(cv);
  return (
    <div>
      <StepHeader title="Experience" description="Roles, internships and volunteering. Most recent first, with results rather than duties." />
      <EntryList<Exp>
        items={cv.experience}
        onChange={(experience) => update({ experience })}
        blank={() => ({ title: '', company: '', period: '', achievements: [] })}
        noun="Role"
        empty="No roles yet. Early in your career? Add an internship, freelance work or a volunteer role."
        title={(e) => e.title}
        subtitle={(e) => [e.company, e.period].filter(Boolean).join(' · ')}
        form={(e, set, i) => (
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Job title" htmlFor={`exp-title-${i}`}><Input id={`exp-title-${i}`} value={e.title} onChange={(ev) => set({ title: ev.target.value })} /></Field>
              <Field label="Company" htmlFor={`exp-co-${i}`}><Input id={`exp-co-${i}`} value={e.company} onChange={(ev) => set({ company: ev.target.value })} /></Field>
              <Field label="Period" htmlFor={`exp-per-${i}`} className="sm:col-span-2"><Input id={`exp-per-${i}`} value={e.period} onChange={(ev) => set({ period: ev.target.value })} placeholder="Jan 2022 – Present" /></Field>
            </div>
            <BulletsEditor
              id={`exp-bul-${i}`}
              value={e.achievements}
              onChange={(achievements) => set({ achievements })}
              jobTitle={e.title || cv.profile.jobTitle}
              company={e.company}
              skills={cv.hardSkills.slice(0, 10)}
              ideas={ideas}
            />
          </div>
        )}
      />
    </div>
  );
}
