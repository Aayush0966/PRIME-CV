'use client';

import { useState } from 'react';
import { useCv } from '@/context/CvContext';
import { TEMPLATES } from '@/lib/cv/templates';
import { Select } from '@/components/ui/input';
import CvPaper from './CvPaper';

/** Live paper preview with a template switcher and an approximate page count. */
export default function PreviewPanel({ className = '' }: { className?: string }) {
  const { cv, templateId, setTemplateId } = useCv();
  const [pages, setPages] = useState(1);
  const id = templateId || 3;

  return (
    <div className={`flex min-h-0 flex-col ${className}`}>
      <div className="flex shrink-0 items-center justify-between gap-3 px-5 py-3">
        <div className="flex items-center gap-2">
          <label htmlFor="tpl" className="sr-only">Template</label>
          <Select id="tpl" value={id} onChange={(e) => setTemplateId(Number(e.target.value))} className="h-9 w-44 text-sm">
            {TEMPLATES.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
          </Select>
        </div>
        <p className="text-[13px] tabular text-muted-foreground">
          About {pages} A4 page{pages > 1 ? 's' : ''}
          {pages > 2 && <span className="ml-1.5 text-accent-foreground">· consider trimming</span>}
        </p>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-8">
        <div className="mx-auto max-w-[640px] rounded-sm shadow-paper">
          <CvPaper templateId={id} cv={cv} pageGuides onPages={setPages} />
        </div>
        <p className="mt-3 text-center text-xs text-muted-foreground">Dashed lines show where A4 pages are likely to break.</p>
      </div>
    </div>
  );
}
