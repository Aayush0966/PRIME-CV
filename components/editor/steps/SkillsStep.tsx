'use client';

import { Plus, Trash2 } from 'lucide-react';
import { useCv } from '@/context/CvContext';
import { Field } from '@/components/ui/field';
import { Input, Select } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { suggestedSkillsFor } from '@/lib/cv/roles';
import { Group, StepHeader, TagInput } from '../kit';

const LEVELS = ['Native', 'Fluent', 'Advanced', 'Intermediate', 'Basic'];

export default function SkillsStep() {
  const { cv, update } = useCv();
  const suggested = suggestedSkillsFor(cv);

  const setLang = (i: number, patch: Partial<{ name: string; level: string }>) =>
    update({ languages: cv.languages.map((l, j) => (j === i ? { ...l, ...patch } : l)) });

  return (
    <div>
      <StepHeader title="Skills" description="Keep what you would be comfortable being interviewed on. Targeted beats long." />
      <div className="space-y-5">
        <Group title="Technical and role skills" description="These are matched against job descriptions by applicant tracking systems.">
          <TagInput id="hard" values={cv.hardSkills} onChange={(hardSkills) => update({ hardSkills })} placeholder="Type a skill and press Enter" suggestions={suggested.hard} />
        </Group>
        <Group title="Working style" description="Two to five. Make them specific, such as “Code review” rather than “Hard-working”.">
          <TagInput id="soft" values={cv.softSkills} onChange={(softSkills) => update({ softSkills })} placeholder="e.g. Mentoring" suggestions={suggested.soft} max={10} />
        </Group>
        <Group title="Languages">
          <div className="space-y-2.5">
            {cv.languages.map((l, i) => (
              <div key={i} className="flex items-end gap-2.5">
                <Field label={i === 0 ? 'Language' : ''} htmlFor={`lang-${i}`} className="flex-1"><Input id={`lang-${i}`} aria-label="Language" value={l.name} onChange={(e) => setLang(i, { name: e.target.value })} /></Field>
                <Field label={i === 0 ? 'Level' : ''} htmlFor={`lvl-${i}`} className="w-40">
                  <Select id={`lvl-${i}`} aria-label="Level" value={l.level} onChange={(e) => setLang(i, { level: e.target.value })}>
                    {[...new Set([l.level, ...LEVELS].filter(Boolean))].map((lv) => <option key={lv}>{lv}</option>)}
                  </Select>
                </Field>
                <Button type="button" variant="ghost" size="icon" aria-label="Remove language" onClick={() => update({ languages: cv.languages.filter((_, j) => j !== i) })} className="text-muted-foreground hover:text-destructive"><Trash2 /></Button>
              </div>
            ))}
            <Button type="button" variant="secondary" onClick={() => update({ languages: [...cv.languages, { name: '', level: 'Fluent' }] })} className="w-full border-dashed"><Plus /> Add language</Button>
          </div>
        </Group>
      </div>
    </div>
  );
}
