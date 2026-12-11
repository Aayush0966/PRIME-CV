'use client';

import { useCv } from '@/context/CvContext';
import { Field } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { EntryList, StepHeader } from '../kit';
import type { CvData } from '@/types/CvData';

type Edu = CvData['education'][number];

export default function EducationStep() {
  const { cv, update } = useCv();
  return (
    <div>
      <StepHeader title="Education" description="Degrees, diplomas and relevant courses. Most recent first." />
      <EntryList<Edu>
        items={cv.education}
        onChange={(education) => update({ education })}
        blank={() => ({ institution: '', degree: '', period: '', gpa: '' })}
        noun="School"
        empty="No education yet. Add a degree, a bootcamp or a course that supports the role you want."
        title={(e) => e.degree || e.institution}
        subtitle={(e) => [e.degree ? e.institution : '', e.period].filter(Boolean).join(' · ')}
        form={(e, set, i) => (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Institution" htmlFor={`edu-inst-${i}`}><Input id={`edu-inst-${i}`} value={e.institution} onChange={(ev) => set({ institution: ev.target.value })} /></Field>
            <Field label="Degree or course" htmlFor={`edu-deg-${i}`}><Input id={`edu-deg-${i}`} value={e.degree ?? ''} onChange={(ev) => set({ degree: ev.target.value })} placeholder="e.g. B.Sc. Computer Science" /></Field>
            <Field label="Period" htmlFor={`edu-per-${i}`}><Input id={`edu-per-${i}`} value={e.period} onChange={(ev) => set({ period: ev.target.value })} placeholder="2018 – 2022" /></Field>
            <Field label="GPA or grade" htmlFor={`edu-gpa-${i}`} optional><Input id={`edu-gpa-${i}`} value={e.gpa ?? ''} onChange={(ev) => set({ gpa: ev.target.value })} placeholder="3.8 / 4.0" /></Field>
          </div>
        )}
      />
    </div>
  );
}
