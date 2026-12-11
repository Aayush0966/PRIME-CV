'use client';

import { useCv } from '@/context/CvContext';
import { Field } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { EntryList, Group, StepHeader } from '../kit';
import type { CvData } from '@/types/CvData';

type Cert = NonNullable<CvData['certifications']>[number];
type Award = CvData['awards'][number];
type Ref = CvData['references'][number];

export default function ExtrasStep() {
  const { cv, update } = useCv();
  return (
    <div>
      <StepHeader title="Extras" description="Certifications, awards and references. All optional, all useful when they are relevant." />
      <div className="space-y-6">
        <Group title="Certifications">
          <EntryList<Cert>
            items={cv.certifications ?? []}
            onChange={(certifications) => update({ certifications })}
            blank={() => ({ title: '', issuer: '', year: '' })}
            noun="Certification"
            empty="Add a licence or certificate that supports the role, such as AWS Solutions Architect."
            title={(c) => c.title}
            subtitle={(c) => [c.issuer, c.year].filter(Boolean).join(' · ')}
            form={(c, set, i) => (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <Field label="Name" htmlFor={`cert-t-${i}`} className="sm:col-span-3"><Input id={`cert-t-${i}`} value={c.title} onChange={(e) => set({ title: e.target.value })} /></Field>
                <Field label="Issuer" htmlFor={`cert-i-${i}`} className="sm:col-span-2"><Input id={`cert-i-${i}`} value={c.issuer} onChange={(e) => set({ issuer: e.target.value })} /></Field>
                <Field label="Year" htmlFor={`cert-y-${i}`}><Input id={`cert-y-${i}`} value={c.year} onChange={(e) => set({ year: e.target.value })} /></Field>
              </div>
            )}
          />
        </Group>
        <Group title="Awards">
          <EntryList<Award>
            items={cv.awards}
            onChange={(awards) => update({ awards })}
            blank={() => ({ title: '', year: '' })}
            noun="Award"
            empty="Scholarships, hackathons, employee of the year. Keep the ones a recruiter would recognise."
            title={(a) => a.title}
            subtitle={(a) => a.year}
            form={(a, set, i) => (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <Field label="Title" htmlFor={`aw-t-${i}`} className="sm:col-span-2"><Input id={`aw-t-${i}`} value={a.title} onChange={(e) => set({ title: e.target.value })} /></Field>
                <Field label="Year" htmlFor={`aw-y-${i}`}><Input id={`aw-y-${i}`} value={a.year} onChange={(e) => set({ year: e.target.value })} /></Field>
              </div>
            )}
          />
        </Group>
        <Group title="References" description="Most CVs say “References available on request” instead. Only add people who have agreed.">
          <EntryList<Ref>
            items={cv.references}
            max={4}
            onChange={(references) => update({ references })}
            blank={() => ({ name: '', position: '', phone: '', email: '' })}
            noun="Reference"
            empty="No references. That is the norm; add one only if the application asks."
            title={(r) => r.name}
            subtitle={(r) => r.position}
            form={(r, set, i) => (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Name" htmlFor={`rf-n-${i}`}><Input id={`rf-n-${i}`} value={r.name} onChange={(e) => set({ name: e.target.value })} /></Field>
                <Field label="Position and company" htmlFor={`rf-p-${i}`}><Input id={`rf-p-${i}`} value={r.position} onChange={(e) => set({ position: e.target.value })} /></Field>
                <Field label="Email" htmlFor={`rf-e-${i}`}><Input id={`rf-e-${i}`} type="email" value={r.email} onChange={(e) => set({ email: e.target.value })} /></Field>
                <Field label="Phone" htmlFor={`rf-ph-${i}`}><Input id={`rf-ph-${i}`} type="tel" value={r.phone} onChange={(e) => set({ phone: e.target.value })} /></Field>
              </div>
            )}
          />
        </Group>
      </div>
    </div>
  );
}
