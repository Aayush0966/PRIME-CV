'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { toast } from 'sonner';
import { AlertTriangle, Check, FileJson, FileText, Linkedin, Sparkles, Upload } from 'lucide-react';
import { useCv } from '@/context/CvContext';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { aiAvailable, aiStructure } from '@/lib/cv/ai-client';
import { importJson } from '@/lib/cv/export';
import { parseCv } from '@/lib/cv/schema';
import { readPdf } from '@/lib/cv/import/pdf-text';
import { parseCvLines } from '@/lib/cv/import/parse-text';
import { parseLinkedInCsvs, readLinkedInFiles } from '@/lib/cv/import/linkedin';
import { fullName } from '@/lib/cv/format';
import { cn } from '@/lib/utils/utils';
import type { CvData } from '@/types/CvData';

type Tab = 'pdf' | 'linkedin' | 'json';

interface Parsed {
  cv: CvData;
  warnings: string[];
  /** Extracted PDF text, kept in memory so the person can opt in to an AI re-read. */
  text?: string;
  via: 'rules' | 'ai';
}

const TABS: Array<{ id: Tab; label: string; icon: typeof FileText }> = [
  { id: 'pdf', label: 'PDF', icon: FileText },
  { id: 'linkedin', label: 'LinkedIn', icon: Linkedin },
  { id: 'json', label: 'Backup', icon: FileJson },
];

export default function ImportDialog({ open, onOpenChange, onDone }: { open: boolean; onOpenChange: (o: boolean) => void; onDone: () => void }) {
  const { cv, replace, setTemplateId, templateId, undo, hasContent } = useCv();
  const [tab, setTab] = useState<Tab>('pdf');
  const [busy, setBusy] = useState(false);
  const [parsed, setParsed] = useState<Parsed | null>(null);
  const [error, setError] = useState('');
  const [aiOn, setAiOn] = useState(false);

  useEffect(() => {
    aiAvailable().then(setAiOn);
  }, []);

  useEffect(() => {
    if (!open) {
      setParsed(null);
      setError('');
      setBusy(false);
    }
  }, [open]);

  const fail = (e: unknown) => setError(e instanceof Error ? e.message : 'Could not read that file.');

  const onPdf = async (files: File[]) => {
    const f = files[0];
    if (!f) return;
    setBusy(true);
    setError('');
    try {
      const doc = await readPdf(f);
      const report = parseCvLines(doc.lines, doc.nameHint);
      setParsed({ cv: report.cv, warnings: report.warnings, text: doc.lines.join('\n').replace(/[\t]/g, ' '), via: 'rules' });
    } catch (e) {
      fail(e);
    } finally {
      setBusy(false);
    }
  };

  const onLinkedIn = async (files: File[]) => {
    if (!files.length) return;
    setBusy(true);
    setError('');
    try {
      const report = parseLinkedInCsvs(await readLinkedInFiles(files));
      setParsed({ cv: report.cv, warnings: report.warnings, via: 'rules' });
    } catch (e) {
      fail(e);
    } finally {
      setBusy(false);
    }
  };

  const onJson = async (files: File[]) => {
    if (!files[0]) return;
    setBusy(true);
    setError('');
    try {
      setParsed({ cv: await importJson(files[0]), warnings: [], via: 'rules' });
    } catch (e) {
      fail(e);
    } finally {
      setBusy(false);
    }
  };

  const rereadWithAi = async () => {
    if (!parsed?.text) return;
    setBusy(true);
    setError('');
    try {
      const result = parseCv(await aiStructure(parsed.text));
      if (!result.ok) throw new Error('The AI returned something that does not look like a CV. Try again.');
      setParsed({ ...parsed, cv: result.data, warnings: [], via: 'ai' });
    } catch (e) {
      fail(e);
    } finally {
      setBusy(false);
    }
  };

  const apply = () => {
    if (!parsed) return;
    const next = parsed.cv;
    replace({
      ...next,
      // Keep what an import cannot know: the photo, the job being applied for and the cover letter.
      profile: { ...next.profile, imageUrl: next.profile.imageUrl || cv.profile.imageUrl },
      target: cv.target,
      coverLetter: cv.coverLetter,
      meta: cv.meta,
    });
    if (!templateId) setTemplateId(3);
    onOpenChange(false);
    onDone();
    toast.success('CV imported. Check each section before you send it.', hasContent ? { action: { label: 'Undo', onClick: undo } } : undefined);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="md">
        <DialogHeader>
          <DialogTitle>Import a CV</DialogTitle>
          <DialogDescription>Bring in a CV you already have. Files are read in your browser and are not uploaded.</DialogDescription>
        </DialogHeader>

        {!parsed ? (
          <div className="overflow-y-auto px-6 py-5">
            <div role="tablist" aria-label="Import source" className="mb-5 grid grid-cols-3 gap-1 rounded-lg bg-muted p-1">
              {TABS.map((t) => {
                const Icon = t.icon;
                return (
                  <button
                    key={t.id}
                    role="tab"
                    aria-selected={tab === t.id}
                    onClick={() => { setTab(t.id); setError(''); }}
                    className={cn('inline-flex h-9 items-center justify-center gap-2 rounded-md text-[13.5px] font-medium transition-colors', tab === t.id ? 'bg-surface text-foreground shadow-xs' : 'text-muted-foreground hover:text-foreground')}
                  >
                    <Icon className="h-4 w-4" /> {t.label}
                  </button>
                );
              })}
            </div>

            {tab === 'pdf' && (
              <Pane
                busy={busy}
                accept="application/pdf,.pdf"
                label="Choose a PDF, or drop it here"
                hint="Any text-based CV works, including LinkedIn's Save to PDF. Scanned images are not supported."
                onFiles={onPdf}
              >
                <p>We read the text, find the sections and fill in the editor. It is a best effort, so you review the result before it replaces anything.</p>
              </Pane>
            )}

            {tab === 'linkedin' && (
              <Pane
                busy={busy}
                accept=".zip,.csv,application/zip,text/csv"
                multiple
                label="Choose LinkedIn's ZIP, or drop it here"
                hint="You can also select Profile.csv, Positions.csv, Education.csv and Skills.csv."
                onFiles={onLinkedIn}
              >
                <p className="font-medium text-foreground">The most accurate route: your own LinkedIn data.</p>
                <ol className="mt-2 list-decimal space-y-1 pl-5">
                  <li>On LinkedIn open <b>Settings &amp; Privacy</b>, then <b>Data privacy</b>, then <b>Get a copy of your data</b>.</li>
                  <li>Pick the items you want (Profile, Positions, Education, Skills) and request the archive.</li>
                  <li>LinkedIn emails you a ZIP, often within minutes. Drop it here.</li>
                </ol>
                <p className="mt-3">Prefer something quicker? On your profile choose <b>More</b>, then <b>Save to PDF</b>, and use the PDF tab. Menu names change from time to time.</p>
                <p className="mt-3 text-[12.5px]">We cannot import from a profile link: LinkedIn requires you to be signed in and does not allow other sites to read profiles.</p>
              </Pane>
            )}

            {tab === 'json' && (
              <Pane busy={busy} accept="application/json,.json" label="Choose a backup file, or drop it here" hint="A .json file saved with “Backup” in the download dialog." onFiles={onJson}>
                <p>Restores a CV exported from Prime CV on this or another device.</p>
              </Pane>
            )}

            {error && (
              <p role="alert" className="mt-4 flex gap-2 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-[13px]">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" /> {error}
              </p>
            )}
          </div>
        ) : (
          <Review parsed={parsed} aiOn={aiOn} busy={busy} replacing={hasContent} onAi={rereadWithAi} onBack={() => { setParsed(null); setError(''); }} onApply={apply} error={error} />
        )}
      </DialogContent>
    </Dialog>
  );
}

function Pane({ children, busy, accept, multiple, label, hint, onFiles }: { children: React.ReactNode; busy: boolean; accept: string; multiple?: boolean; label: string; hint: string; onFiles: (f: File[]) => void }) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  return (
    <div>
      <div className="space-y-1.5 text-[13.5px] leading-relaxed text-muted-foreground">{children}</div>
      <input id={id} ref={input} type="file" accept={accept} multiple={multiple} className="sr-only" onChange={(e) => { onFiles(Array.from(e.target.files ?? [])); e.target.value = ''; }} />
      <button
        type="button"
        disabled={busy}
        onClick={() => input.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); onFiles(Array.from(e.dataTransfer.files)); }}
        className={cn('mt-4 flex w-full flex-col items-center gap-1.5 rounded-xl border-2 border-dashed px-4 py-8 text-center transition-colors disabled:opacity-60', over ? 'border-primary bg-accent' : 'border-input hover:border-primary/60 hover:bg-accent/40')}
      >
        <Upload className={cn('h-5 w-5', busy ? 'animate-pulse text-primary' : 'text-muted-foreground')} />
        <span className="text-[14px] font-medium text-foreground">{busy ? 'Reading…' : label}</span>
        <span className="text-[12.5px] text-muted-foreground">{hint}</span>
      </button>
    </div>
  );
}

function Review({ parsed, aiOn, busy, replacing, onAi, onBack, onApply, error }: { parsed: Parsed; aiOn: boolean; busy: boolean; replacing: boolean; onAi: () => void; onBack: () => void; onApply: () => void; error: string }) {
  const { cv } = parsed;
  const rows: Array<[string, string, boolean]> = [
    ['Name', fullName(cv) || 'Not found', Boolean(fullName(cv))],
    ['Job title', cv.profile.jobTitle || 'Not found', Boolean(cv.profile.jobTitle)],
    ['Email', cv.contact.email || 'Not found', Boolean(cv.contact.email)],
    ['Summary', cv.profile.about ? `${(cv.profile.about.match(/\S+/g) ?? []).length} words` : 'Not found', Boolean(cv.profile.about)],
    ['Experience', `${cv.experience.length} role${cv.experience.length === 1 ? '' : 's'}, ${cv.experience.reduce((n, e) => n + e.achievements.length, 0)} bullets`, cv.experience.length > 0],
    ['Education', `${cv.education.length} entr${cv.education.length === 1 ? 'y' : 'ies'}`, cv.education.length > 0],
    ['Skills', `${cv.hardSkills.length + cv.softSkills.length} found`, cv.hardSkills.length + cv.softSkills.length > 0],
  ];
  if (cv.projects.length) rows.push(['Projects', String(cv.projects.length), true]);
  if (cv.languages.length) rows.push(['Languages', cv.languages.map((l) => l.name).join(', '), true]);
  if (cv.certifications?.length) rows.push(['Certifications', String(cv.certifications.length), true]);

  return (
    <>
      <div className="overflow-y-auto px-6 py-5">
        <p className="text-[14px]">Here is what we found{parsed.via === 'ai' ? ' with AI' : ''}. You can fix anything in the editor.</p>
        <ul className="mt-3 divide-y divide-border rounded-lg border border-border">
          {rows.map(([k, v, ok]) => (
            <li key={k} className="flex items-center gap-3 px-3.5 py-2.5 text-[13.5px]">
              {ok ? <Check className="h-4 w-4 shrink-0 text-success" aria-label="Found" /> : <AlertTriangle className="h-4 w-4 shrink-0 text-accent-foreground" aria-label="Missing" />}
              <span className="w-28 shrink-0 text-muted-foreground">{k}</span>
              <span className={cn('min-w-0 truncate', !ok && 'text-muted-foreground')}>{v}</span>
            </li>
          ))}
        </ul>

        {parsed.warnings.map((w) => (
          <p key={w} className="mt-3 flex gap-2 rounded-md bg-accent px-3 py-2 text-[13px] text-accent-foreground"><AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />{w}</p>
        ))}

        {aiOn && parsed.text && parsed.via === 'rules' && (
          <div className="mt-4 rounded-lg border border-border bg-muted/40 p-3.5">
            <p className="text-[13.5px] font-medium">Something missing or in the wrong place?</p>
            <p className="mt-0.5 text-[12.5px] text-muted-foreground">An AI re-read handles unusual layouts better. It sends the text of this file, including your name and contact details, to the AI provider. Nothing is sent unless you press the button.</p>
            <Button variant="soft" size="sm" className="mt-2.5" onClick={onAi} loading={busy}>{!busy && <Sparkles />} Re-read with AI</Button>
          </div>
        )}
        {error && <p role="alert" className="mt-3 text-[13px] text-destructive">{error}</p>}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-muted/50 px-6 py-3.5">
        <Button variant="ghost" size="sm" onClick={onBack}>Back</Button>
        <div className="flex items-center gap-3">
          {replacing && <span className="hidden text-[12.5px] text-muted-foreground sm:inline">Replaces your current CV. Undo is one click away.</span>}
          <Button onClick={onApply}>Use this CV</Button>
        </div>
      </div>
    </>
  );
}
