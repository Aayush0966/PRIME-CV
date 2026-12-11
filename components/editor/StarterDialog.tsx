'use client';

import { useRef, useState } from 'react';
import { ArrowLeft, BarChart3, Briefcase, Code2, Compass, FileUp, GraduationCap, Megaphone, PenTool, type LucideIcon } from 'lucide-react';
import { toast } from 'sonner';
import { useCv } from '@/context/CvContext';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ROLE_CATEGORIES, buildPresetCv } from '@/lib/cv/roles';
import { templatesForCategory } from '@/lib/cv/templates';
import { emptyCv } from '@/lib/cv/schema';
import { importJson } from '@/lib/cv/export';
import { cn } from '@/lib/utils/utils';

const ICONS: Record<string, LucideIcon> = { Code2, PenTool, Compass, BarChart3, Megaphone, Briefcase, GraduationCap };

interface Props {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  /** Called after a role/blank/import is chosen. */
  onDone: () => void;
  /** First run: no cancel affordance until something is chosen. */
  firstRun?: boolean;
}

export default function StarterDialog({ open, onOpenChange, onDone, firstRun }: Props) {
  const { replace, setTemplateId, undo, hasContent } = useCv();
  const [catId, setCatId] = useState<string | null>(null);
  const file = useRef<HTMLInputElement>(null);
  const cat = ROLE_CATEGORIES.find((c) => c.id === catId);

  const finish = (message: string) => {
    onOpenChange(false);
    setCatId(null);
    onDone();
    if (hasContent) toast(message, { action: { label: 'Undo', onClick: undo } });
  };

  const pick = (categoryId: string, specId: string) => {
    replace(buildPresetCv(categoryId, specId));
    setTemplateId(templatesForCategory(categoryId)[0].id);
    finish('Starter content loaded');
  };

  const blank = () => {
    replace(emptyCv());
    setTemplateId(3);
    finish('Started a blank CV');
  };

  const onImport = async (f?: File) => {
    if (!f) return;
    try {
      replace(await importJson(f));
      finish('Backup imported');
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Could not import that file.');
    } finally {
      if (file.current) file.current.value = '';
    }
  };

  return (
    <Dialog open={open} onOpenChange={(o) => (firstRun && !o ? undefined : onOpenChange(o))}>
      <DialogContent size="lg" hideClose={firstRun} onInteractOutside={(e) => firstRun && e.preventDefault()} onOpenAutoFocus={(e) => { e.preventDefault(); (e.currentTarget as HTMLElement).focus(); }}>
        <DialogHeader>
          {cat ? (
            <button onClick={() => setCatId(null)} className="mb-1 inline-flex items-center gap-1 text-[13px] text-muted-foreground transition-colors hover:text-foreground"><ArrowLeft className="h-3.5 w-3.5" /> All roles</button>
          ) : null}
          <DialogTitle>{cat ? `Which kind of ${cat.label.toLowerCase()}?` : 'What kind of CV are you building?'}</DialogTitle>
          <DialogDescription>
            {cat ? 'We load realistic starter content, skill suggestions and the best-fitting templates. Everything is editable.' : 'Pick the closest role. It sets up starter text and suggestions you can edit. No account needed.'}
          </DialogDescription>
        </DialogHeader>

        <div className="overflow-y-auto px-6 py-5">
          {!cat ? (
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {ROLE_CATEGORIES.map((c) => {
                const Icon = ICONS[c.icon] ?? Briefcase;
                return (
                  <li key={c.id}>
                    <button onClick={() => setCatId(c.id)} className="flex h-full w-full items-start gap-3.5 rounded-xl border border-border bg-surface p-4 text-left transition-[border-color,background-color] duration-150 hover:border-primary/60 hover:bg-accent/50">
                      <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground"><Icon className="h-[18px] w-[18px]" /></span>
                      <span>
                        <span className="block text-[15px] font-semibold">{c.label}</span>
                        <span className="block text-[13px] leading-snug text-muted-foreground">{c.blurb}</span>
                        <span className="mt-1 block text-xs text-muted-foreground">{c.specializations.length} specialisations</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <ul className={cn('grid gap-2', cat.specializations.length > 5 ? 'sm:grid-cols-2' : '')}>
              {cat.specializations.map((s) => (
                <li key={s.id}>
                  <button onClick={() => pick(cat.id, s.id)} className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-left transition-[border-color,background-color] duration-150 hover:border-primary/60 hover:bg-accent/50">
                    <span className="block text-[15px] font-semibold">{s.label}</span>
                    <span className="mt-0.5 block text-[13px] text-muted-foreground">{s.skills.slice(0, 4).join(' · ')}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-muted/50 px-6 py-3.5">
          <p className="text-[13px] text-muted-foreground">Not in the list? Start blank, then use any template.</p>
          <div className="flex gap-2">
            <input ref={file} type="file" accept="application/json,.json" className="sr-only" onChange={(e) => onImport(e.target.files?.[0])} />
            <Button variant="ghost" size="sm" onClick={() => file.current?.click()}><FileUp /> Import backup</Button>
            <Button variant="secondary" size="sm" onClick={blank}>Start blank</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
