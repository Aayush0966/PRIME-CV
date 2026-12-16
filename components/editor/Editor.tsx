'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, ArrowRight, Eye } from 'lucide-react';
import { useCv } from '@/context/CvContext';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { analyzeCv } from '@/lib/cv/analyze';
import { buildPresetCv, getPreset } from '@/lib/cv/roles';
import { templateById, templatesForCategory } from '@/lib/cv/templates';
import { cn } from '@/lib/utils/utils';
import TopBar from './TopBar';
import PreviewPanel from './PreviewPanel';
import StarterDialog from './StarterDialog';
import ExportDialog from './ExportDialog';
import ImportDialog from './ImportDialog';
import { STEPS, type StepId } from './steps';
import StartStep from './steps/StartStep';
import AboutStep from './steps/AboutStep';
import ExperienceStep from './steps/ExperienceStep';
import ProjectsStep from './steps/ProjectsStep';
import EducationStep from './steps/EducationStep';
import SkillsStep from './steps/SkillsStep';
import ExtrasStep from './steps/ExtrasStep';
import ReviewStep from './steps/ReviewStep';
import TailorStep from './steps/TailorStep';
import CoverStep from './steps/CoverStep';

export default function Editor() {
  const { cv, hydrated, hasContent, replace, setTemplateId } = useCv();
  const params = useSearchParams();
  const router = useRouter();
  const roleParam = params.get('role');
  const pendingTemplate = useRef<number | null>(null);
  const [step, setStep] = useState<StepId>('about');
  const [starter, setStarter] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [importing, setImporting] = useState(false);
  const [previewing, setPreviewing] = useState(false);

  // First visit: ask for a role before showing an empty form.
  const firstRun = hydrated && !hasContent && !roleParam;
  useEffect(() => {
    if (firstRun) setStarter(true);
  }, [firstRun]);

  // Deep links from the landing page: ?role=developer:frontend and ?template=7
  useEffect(() => {
    if (!hydrated) return;
    const tpl = Number(params.get('template'));
    const [c, sp] = (roleParam ?? '').split(':');
    if (roleParam && !hasContent && getPreset(c, sp)) {
      replace(buildPresetCv(c, sp));
      setTemplateId(templatesForCategory(c)[0].id);
    }
    if (tpl && templateById(tpl)) {
      if (hasContent || (roleParam && getPreset(c, sp))) setTemplateId(tpl);
      else pendingTemplate.current = tpl;
    }
    if (roleParam || tpl) router.replace('/dashboard', { scroll: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated]);

  // A template chosen on the landing page is applied once the starter dialog creates a CV.
  useEffect(() => {
    if (hasContent && pendingTemplate.current) {
      setTemplateId(pendingTemplate.current);
      pendingTemplate.current = null;
    }
  }, [hasContent, setTemplateId]);

  const go = useCallback((s: StepId) => {
    setStep(s);
    document.getElementById('main')?.scrollTo({ top: 0 });
  }, []);

  // Count of open "fix" items per step, shown as a small dot.
  const issues = useMemo(() => {
    const map: Partial<Record<StepId, number>> = {};
    if (!hasContent) return map;
    for (const c of analyzeCv(cv).checks) if (c.severity === 'fix' && c.step) map[c.step] = (map[c.step] ?? 0) + 1;
    return map;
  }, [cv, hasContent]);

  const idx = STEPS.findIndex((s) => s.id === step);
  const prev = STEPS[idx - 1];
  const next = STEPS[idx + 1];

  const content = (() => {
    switch (step) {
      case 'start': return <StartStep onChangeRole={() => setStarter(true)} onNext={() => go('about')} />;
      case 'about': return <AboutStep />;
      case 'experience': return <ExperienceStep />;
      case 'projects': return <ProjectsStep />;
      case 'education': return <EducationStep />;
      case 'skills': return <SkillsStep />;
      case 'extras': return <ExtrasStep />;
      case 'tailor': return <TailorStep go={go} />;
      case 'cover': return <CoverStep go={go} />;
      case 'review': return <ReviewStep go={go} onExport={() => setExporting(true)} />;
    }
  })();

  return (
    <div className="prime-editor flex h-dvh flex-col bg-surface">
      <TopBar onExport={() => setExporting(true)} onPreview={() => setPreviewing(true)} onImport={() => setImporting(true)} />

      <div className="flex min-h-0 flex-1">
        {/* Step rail (desktop) */}
        <nav aria-label="CV sections" className="hidden w-56 shrink-0 flex-col gap-0.5 border-r border-border bg-background px-3 py-5 lg:flex">
          {STEPS.map((s) => {
            const active = s.id === step;
            const Icon = s.icon;
            return (
              <button
                key={s.id}
                onClick={() => go(s.id)}
                aria-current={active ? 'step' : undefined}
                className={cn('flex h-10 items-center gap-3 rounded-lg px-3 text-left text-[14px] font-medium transition-colors duration-150', active ? 'bg-accent text-accent-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground')}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="flex-1 truncate">{s.label}</span>
                {issues[s.id] ? <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-label={`${issues[s.id]} to fix`} /> : null}
              </button>
            );
          })}
        </nav>

        <main id="main" className="min-w-0 flex-1 overflow-y-auto" tabIndex={-1}>
          {/* Step tabs (tablet and phone) */}
          <nav aria-label="CV sections" className="sticky top-0 z-10 flex gap-1 overflow-x-auto border-b border-border bg-surface/95 px-3 py-2 scrollbar-hide lg:hidden">
            {STEPS.map((s) => (
              <button
                key={s.id}
                onClick={() => go(s.id)}
                aria-current={s.id === step ? 'step' : undefined}
                className={cn('relative shrink-0 rounded-lg px-3 py-1.5 text-[13px] font-medium transition-colors', s.id === step ? 'bg-accent text-accent-foreground' : 'text-muted-foreground hover:bg-muted')}
              >
                {s.label}
                {issues[s.id] ? <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-primary" /> : null}
              </button>
            ))}
          </nav>

          <div key={step} className="mx-auto max-w-2xl animate-fade-up px-4 pb-24 pt-8 sm:px-8 lg:pb-16">
            {content}

            {step !== 'start' && (
              <div className="mt-10 flex items-center justify-between border-t border-border pt-6">
                {prev ? <Button variant="ghost" onClick={() => go(prev.id)}><ArrowLeft /> {prev.label}</Button> : <span />}
                {next ? <Button variant="secondary" onClick={() => go(next.id)}>{next.label} <ArrowRight /></Button> : <Button onClick={() => setExporting(true)}>Download CV</Button>}
              </div>
            )}
          </div>
        </main>

        {/* Live preview (wide screens) */}
        <aside aria-label="CV preview" className="hidden w-[44%] max-w-[700px] shrink-0 border-l border-border prime-paper-grid xl:flex xl:flex-col">
          <PreviewPanel className="h-full" mode={step === 'cover' ? 'cover' : 'cv'} />
        </aside>
      </div>

      {/* Preview for narrower screens */}
      <Dialog open={previewing} onOpenChange={setPreviewing}>
        <DialogContent size="lg" className="prime-paper-grid h-[92dvh]">
          <DialogHeader className="bg-surface">
            <DialogTitle>Preview</DialogTitle>
            <DialogDescription>Exactly what the PDF will look like.</DialogDescription>
          </DialogHeader>
          <PreviewPanel className="min-h-0 flex-1" mode={step === 'cover' ? 'cover' : 'cv'} />
          <div className="border-t border-border bg-surface p-3">
            <Button className="w-full" onClick={() => { setPreviewing(false); setExporting(true); }}><Eye /> Download this CV</Button>
          </div>
        </DialogContent>
      </Dialog>

      <StarterDialog open={starter} onOpenChange={setStarter} firstRun={firstRun} onDone={() => go(step === 'start' ? 'start' : 'about')} onImport={() => { setStarter(false); setImporting(true); }} />
      <ImportDialog open={importing} onOpenChange={setImporting} onDone={() => go('about')} />
      <ExportDialog open={exporting} onOpenChange={setExporting} go={go} />
    </div>
  );
}
