'use client';

import { useRef, useState } from 'react';
import { Camera, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { useCv } from '@/context/CvContext';
import { Field } from '@/components/ui/field';
import { Input, Textarea } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { photoToDataUrl } from '@/lib/cv/export';
import { aiSummary, aiImprove } from '@/lib/cv/ai-client';
import { AiButton, Group, StepHeader, aiError } from '../kit';
import type { CvData } from '@/types/CvData';

export default function AboutStep() {
  const { cv, update } = useCv();
  const { profile: p, contact: c } = cv;
  const [busy, setBusy] = useState(false);
  const [aiBusy, setAiBusy] = useState(false);
  const file = useRef<HTMLInputElement>(null);

  const setProfile = (patch: Partial<CvData['profile']>) => update((prev) => ({ profile: { ...prev.profile, ...patch } }));
  const setContact = (patch: Partial<CvData['contact']>) => update((prev) => ({ contact: { ...prev.contact, ...patch } }));

  const onPhoto = async (f?: File) => {
    if (!f) return;
    setBusy(true);
    try {
      setProfile({ imageUrl: await photoToDataUrl(f) });
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Could not use that image.');
    } finally {
      setBusy(false);
      if (file.current) file.current.value = '';
    }
  };

  const draftSummary = async () => {
    setAiBusy(true);
    try {
      const text = p.about.trim()
        ? await aiImprove(p.about, 'summary')
        : await aiSummary({ jobTitle: p.jobTitle, skills: cv.hardSkills.slice(0, 10) });
      setProfile({ about: text });
    } catch (e) {
      aiError(e);
    } finally {
      setAiBusy(false);
    }
  };

  const words = (p.about.match(/\S+/g) ?? []).length;
  const initials = `${p.firstName[0] ?? ''}${p.lastName[0] ?? ''}`.toUpperCase();

  return (
    <div>
      <StepHeader title="About you" description="Who you are and how to reach you. The preview updates as you type." />
      <div className="space-y-5">
        <Group>
          <div className="flex flex-col gap-6 sm:flex-row">
            <div className="flex shrink-0 flex-row items-center gap-4 sm:w-36 sm:flex-col sm:items-start">
              <div className="relative h-24 w-24 overflow-hidden rounded-2xl border border-border bg-muted">
                {p.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.imageUrl} alt="Your profile photo" className="h-full w-full object-cover" />
                ) : (
                  <span className="flex h-full w-full items-center justify-center font-display text-2xl text-muted-foreground">{initials || <Camera className="h-6 w-6" />}</span>
                )}
              </div>
              <div className="flex flex-col gap-1.5">
                <input ref={file} id="photo" type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" onChange={(e) => onPhoto(e.target.files?.[0])} />
                <Button type="button" variant="secondary" size="sm" loading={busy} onClick={() => file.current?.click()}>{p.imageUrl ? 'Change photo' : 'Add photo'}</Button>
                {p.imageUrl && (
                  <Button type="button" variant="ghost" size="sm" onClick={() => setProfile({ imageUrl: '' })} className="text-muted-foreground"><Trash2 /> Remove</Button>
                )}
                <p className="max-w-[9rem] text-xs text-muted-foreground">Stays on this device. Only some templates show it.</p>
              </div>
            </div>
            <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="First name" htmlFor="firstName"><Input id="firstName" autoComplete="given-name" value={p.firstName} onChange={(e) => setProfile({ firstName: e.target.value })} /></Field>
              <Field label="Last name" htmlFor="lastName"><Input id="lastName" autoComplete="family-name" value={p.lastName} onChange={(e) => setProfile({ lastName: e.target.value })} /></Field>
              <Field label="Job title" htmlFor="jobTitle" className="sm:col-span-2" hint="The role you want, not necessarily the one you have."><Input id="jobTitle" value={p.jobTitle} onChange={(e) => setProfile({ jobTitle: e.target.value })} placeholder="e.g. Frontend Developer" /></Field>
            </div>
          </div>
        </Group>

        <Group title="Summary" description="Two or three sentences: what you do, what you are good at, what you want next.">
          <Field
            label="Professional summary"
            htmlFor="about"
            action={<AiButton label={p.about.trim() ? 'Improve with AI' : 'Draft with AI'} onClick={draftSummary} busy={aiBusy} />}
            hint={`${words} words. Aim for 40 to 70.`}
          >
            <Textarea id="about" rows={5} value={p.about} onChange={(e) => setProfile({ about: e.target.value })} />
          </Field>
        </Group>

        <Group title="Contact and links">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Email" htmlFor="email"><Input id="email" type="email" autoComplete="email" value={c.email} onChange={(e) => setContact({ email: e.target.value })} /></Field>
            <Field label="Phone" htmlFor="phone" optional><Input id="phone" type="tel" autoComplete="tel" value={c.phone} onChange={(e) => setContact({ phone: e.target.value })} /></Field>
            <Field label="Location" htmlFor="address" hint="City and country is enough."><Input id="address" autoComplete="address-level2" value={c.address} onChange={(e) => setContact({ address: e.target.value })} /></Field>
            <Field label="LinkedIn" htmlFor="linkedin" optional><Input id="linkedin" inputMode="url" value={c.linkedin} onChange={(e) => setContact({ linkedin: e.target.value })} placeholder="linkedin.com/in/you" /></Field>
            <Field label="GitHub" htmlFor="github" optional><Input id="github" inputMode="url" value={c.github ?? ''} onChange={(e) => setContact({ github: e.target.value })} placeholder="github.com/you" /></Field>
            <Field label="Portfolio" htmlFor="portfolio" optional><Input id="portfolio" inputMode="url" value={c.portfolio ?? ''} onChange={(e) => setContact({ portfolio: e.target.value })} placeholder="yourname.design" /></Field>
            <Field label="Website or blog" htmlFor="website" optional className="sm:col-span-2"><Input id="website" inputMode="url" value={c.website ?? ''} onChange={(e) => setContact({ website: e.target.value })} /></Field>
          </div>
        </Group>

        <details className="group rounded-xl border border-border bg-surface shadow-sm">
          <summary className="flex cursor-pointer list-none items-center justify-between rounded-xl px-5 py-4 text-[15px] font-semibold marker:hidden sm:px-6">
            <span>
              Personal details
              <span className="mt-0.5 block text-[13px] font-normal text-muted-foreground">Only the Formal CV template prints these. Leave blank if your country does not expect them.</span>
            </span>
            <span className="text-muted-foreground transition-transform group-open:rotate-180" aria-hidden>▾</span>
          </summary>
          <div className="grid grid-cols-1 gap-4 border-t border-border p-5 sm:grid-cols-2 sm:p-6">
            <Field label="Date of birth" htmlFor="dob"><Input id="dob" type="date" value={p.dateOfBirth} onChange={(e) => setProfile({ dateOfBirth: e.target.value })} /></Field>
            <Field label="Gender" htmlFor="gender"><Input id="gender" value={p.gender} onChange={(e) => setProfile({ gender: e.target.value })} /></Field>
            <Field label="Marital status" htmlFor="marital"><Input id="marital" value={p.maritalStatus} onChange={(e) => setProfile({ maritalStatus: e.target.value })} /></Field>
            <Field label="Religion" htmlFor="religion"><Input id="religion" value={p.religion} onChange={(e) => setProfile({ religion: e.target.value })} /></Field>
            <Field label="Passport number" htmlFor="passport"><Input id="passport" value={p.passportNo ?? ''} onChange={(e) => setProfile({ passportNo: e.target.value })} /></Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Issued" htmlFor="pIssue"><Input id="pIssue" type="date" value={p.passportIssueDate ?? ''} onChange={(e) => setProfile({ passportIssueDate: e.target.value })} /></Field>
              <Field label="Expires" htmlFor="pExp"><Input id="pExp" type="date" value={p.passportExpiryDate ?? ''} onChange={(e) => setProfile({ passportExpiryDate: e.target.value })} /></Field>
            </div>
            <Field label="Personal statement" htmlFor="philosophy" optional className="sm:col-span-2"><Textarea id="philosophy" rows={3} value={p.philosophy} onChange={(e) => setProfile({ philosophy: e.target.value })} /></Field>
          </div>
        </details>
      </div>
    </div>
  );
}
