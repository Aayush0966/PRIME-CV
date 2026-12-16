'use client';

import { useCv } from '@/context/CvContext';
import { Field } from '@/components/ui/field';
import { Input, Textarea } from '@/components/ui/input';
import { EntryList, StepHeader, TagInput } from '../kit';
import type { CvData } from '@/types/CvData';

type Proj = CvData['projects'][number];

export default function ProjectsStep() {
  const { cv, update } = useCv();
  return (
    <div>
      <StepHeader title="Projects" description="Work you can point at. For developers and designers this is often the strongest section." />
      <EntryList<Proj>
        items={cv.projects}
        onChange={(projects) => update({ projects })}
        blank={() => ({ title: '', description: '', technologies: [], projectUrl: '', githubUrl: '', period: '' })}
        noun="Project"
        empty="No projects yet. Add one thing you built, designed or shipped, with a link if you can."
        title={(p) => p.title}
        subtitle={(p) => [p.period, p.technologies.slice(0, 3).join(', ')].filter(Boolean).join(' · ')}
        form={(p, set, i) => (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Project name" htmlFor={`pr-title-${i}`}><Input id={`pr-title-${i}`} value={p.title} onChange={(e) => set({ title: e.target.value })} /></Field>
            <Field label="Period" htmlFor={`pr-per-${i}`}><Input id={`pr-per-${i}`} value={p.period} onChange={(e) => set({ period: e.target.value })} placeholder="2024" /></Field>
            <Field label="What it is and what you did" htmlFor={`pr-desc-${i}`} className="sm:col-span-2"><Textarea id={`pr-desc-${i}`} rows={3} value={p.description} onChange={(e) => set({ description: e.target.value })} /></Field>
            <Field label="Tools and technologies" htmlFor={`pr-tech-${i}`} className="sm:col-span-2" hint="Press Enter or comma after each one.">
              <TagInput id={`pr-tech-${i}`} values={p.technologies} onChange={(technologies) => set({ technologies })} placeholder="React, Figma, PostgreSQL" />
            </Field>
            <Field label="Live link" htmlFor={`pr-url-${i}`} optional><Input id={`pr-url-${i}`} inputMode="url" value={p.projectUrl} onChange={(e) => set({ projectUrl: e.target.value })} /></Field>
            <Field label="Source or case study" htmlFor={`pr-gh-${i}`} optional><Input id={`pr-gh-${i}`} inputMode="url" value={p.githubUrl} onChange={(e) => set({ githubUrl: e.target.value })} /></Field>
          </div>
        )}
      />
    </div>
  );
}
