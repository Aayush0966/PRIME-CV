'use client';

import { useMemo, useState } from 'react';
import { Check, Shuffle } from 'lucide-react';
import { useCv } from '@/context/CvContext';
import { Button } from '@/components/ui/button';
import { getCategory, getPreset } from '@/lib/cv/roles';
import { TEMPLATES, templatesForCategory } from '@/lib/cv/templates';
import { cn } from '@/lib/utils/utils';
import CvPaper from '../CvPaper';
import { StepHeader } from '../kit';

export default function StartStep({ onChangeRole, onNext }: { onChangeRole: () => void; onNext: () => void }) {
  const { cv, templateId, setTemplateId } = useCv();
  const cat = getCategory(cv.meta?.category);
  const preset = getPreset(cv.meta?.category, cv.meta?.specialization);
  const [onlyFit, setOnlyFit] = useState(Boolean(cat));

  const ordered = useMemo(() => templatesForCategory(cat?.id), [cat?.id]);
  const shown = onlyFit && cat ? ordered.filter((t) => t.fits.includes(cat.id)) : ordered;

  return (
    <div>
      <StepHeader title="Role and template" description="Your role picks the starter content and suggestions. The template only changes how it looks, so you can switch any time." />

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-surface p-4 shadow-xs sm:px-5">
        <div>
          <p className="text-xs text-muted-foreground">Your role</p>
          <p className="text-[17px] font-semibold">{preset ? preset.label : cat ? cat.label : 'Custom CV'}</p>
          {cat && preset && <p className="text-[13px] text-muted-foreground">{cat.label}</p>}
        </div>
        <Button variant="secondary" onClick={onChangeRole}><Shuffle /> Change role</Button>
      </div>

      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="text-[15px] font-semibold">{shown.length} of {TEMPLATES.length} templates</h2>
        {cat && (
          <div className="inline-flex rounded-lg border border-border bg-muted p-0.5 text-[13px]" role="group" aria-label="Filter templates">
            {[{ v: true, l: `For ${cat.label.toLowerCase()}s` }, { v: false, l: 'All' }].map((o) => (
              <button key={o.l} aria-pressed={onlyFit === o.v} onClick={() => setOnlyFit(o.v)} className={cn('rounded-md px-3 py-1 font-medium transition-colors', onlyFit === o.v ? 'bg-surface text-foreground shadow-xs' : 'text-muted-foreground hover:text-foreground')}>{o.l}</button>
            ))}
          </div>
        )}
      </div>

      <ul className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        {shown.map((t) => {
          const active = t.id === templateId;
          return (
            <li key={t.id}>
              <button
                onClick={() => setTemplateId(t.id)}
                aria-pressed={active}
                className={cn('group block w-full rounded-xl border bg-surface p-2.5 text-left shadow-xs transition-[border-color,box-shadow] duration-150 hover:shadow-md', active ? 'border-primary ring-2 ring-primary/30' : 'border-border hover:border-foreground/30')}
              >
                <div className="relative max-h-72 overflow-hidden rounded-md border border-border bg-white">
                  <CvPaper templateId={t.id} cv={cv} />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-linear-to-t from-white/90 to-transparent" aria-hidden />
                  {active && (
                    <span className="absolute right-2 top-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm"><Check className="h-3.5 w-3.5" aria-label="Selected" /></span>
                  )}
                </div>
                <div className="px-1 pb-0.5 pt-2.5">
                  <p className="text-[14px] font-semibold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.layout}{t.photo ? ' · photo' : ''}</p>
                </div>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-[13px] text-muted-foreground">{shown.find((t) => t.id === templateId)?.blurb ?? TEMPLATES.find((t) => t.id === templateId)?.blurb}</p>

      <div className="mt-8 flex justify-end">
        <Button size="lg" onClick={onNext}>Continue to About you</Button>
      </div>
    </div>
  );
}
