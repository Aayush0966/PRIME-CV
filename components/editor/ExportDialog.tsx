'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { AlertTriangle, Download, FileJson, FileText, Printer, Type } from 'lucide-react';
import { useCv } from '@/context/CvContext';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { analyzeCv } from '@/lib/cv/analyze';
import { exportDocx, exportJson, exportPdf, exportText, printCv, type PdfLayout } from '@/lib/cv/export';
import { loadPrefs, savePrefs } from '@/lib/cv/storage';
import { cn } from '@/lib/utils/utils';
import { templateById } from '@/lib/cv/templates';
import type { StepId } from './steps';

export default function ExportDialog({ open, onOpenChange, go }: { open: boolean; onOpenChange: (o: boolean) => void; go: (s: StepId) => void }) {
  const { cv, templateId } = useCv();
  const [layout, setLayoutState] = useState<PdfLayout>(() => loadPrefs().layout);
  const [busy, setBusy] = useState<string | null>(null);
  const tpl = templateById(templateId);

  const setLayout = (l: PdfLayout) => {
    setLayoutState(l);
    savePrefs({ ...loadPrefs(), layout: l });
  };

  const blocking = analyzeCv(cv).checks.filter((c) => c.severity === 'fix' && ['name', 'placeholders', 'brackets', 'email'].includes(c.id));

  const run = async (key: string, fn: () => Promise<void> | void, success?: string) => {
    setBusy(key);
    try {
      await fn();
      if (success) toast.success(success);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Export failed.');
    } finally {
      setBusy(null);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="md">
        <DialogHeader>
          <DialogTitle>Download your CV</DialogTitle>
          <DialogDescription>{tpl ? `${tpl.name} template` : 'Choose a template first'}. No account needed.</DialogDescription>
        </DialogHeader>

        <div className="space-y-5 overflow-y-auto px-6 py-5">
          {blocking.length > 0 && (
            <div className="flex gap-3 rounded-lg border border-destructive/30 bg-destructive/5 p-3.5 text-[13px]" role="status">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
              <div>
                <p className="font-medium text-foreground">Your CV still has placeholder content</p>
                <p className="text-muted-foreground">{blocking[0].detail}</p>
                <button className="mt-1 font-medium text-primary underline-offset-2 hover:underline" onClick={() => { onOpenChange(false); go('review'); }}>Review it first</button>
              </div>
            </div>
          )}

          <div>
            <p className="mb-2 text-[13px] font-medium">PDF layout</p>
            <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="PDF layout">
              {([
                { v: 'a4', t: 'A4 pages', d: 'Standard pages. Best for email, upload forms and printing.' },
                { v: 'single', t: 'One long page', d: 'No page breaks. Best for reading on screens.' },
              ] as const).map((o) => (
                <button key={o.v} role="radio" aria-checked={layout === o.v} onClick={() => setLayout(o.v)} className={cn('rounded-lg border p-3 text-left transition-[border-color,background-color] duration-150', layout === o.v ? 'border-primary bg-accent/60' : 'border-border hover:border-foreground/30')}>
                  <span className="block text-[14px] font-semibold">{o.t}</span>
                  <span className="block text-xs leading-snug text-muted-foreground">{o.d}</span>
                </button>
              ))}
            </div>
          </div>

          <Button size="lg" className="w-full" loading={busy === 'pdf'} onClick={() => run('pdf', () => exportPdf(templateId, cv, layout), 'PDF downloaded')}>
            {busy !== 'pdf' && <Download />} Download PDF
          </Button>

          <div>
            <p className="mb-2 text-[13px] font-medium">Other formats</p>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="secondary" className="justify-start" onClick={() => { printCv(templateId, cv, layout); }}><Printer /> Print or save as PDF</Button>
              <Button variant="secondary" className="justify-start" loading={busy === 'docx'} onClick={() => run('docx', () => exportDocx(cv), 'Word file downloaded')}><FileText /> Word (.docx)</Button>
              <Button variant="secondary" className="justify-start" onClick={() => run('txt', () => exportText(cv, 'txt'))}><Type /> Plain text</Button>
              <Button variant="secondary" className="justify-start" onClick={() => run('md', () => exportText(cv, 'md'))}><Type /> Markdown</Button>
              <Button variant="secondary" className="col-span-2 justify-start" onClick={() => run('json', () => exportJson(cv), 'Backup saved')}><FileJson /> Backup (.json), restore it any time</Button>
            </div>
            <p className="mt-2.5 text-xs text-muted-foreground">Word and text exports use one clean column, which is the safest shape for job portals that parse your CV.</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
