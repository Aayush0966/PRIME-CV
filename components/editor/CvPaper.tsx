'use client';

import { useEffect, useRef, useState, type ComponentType } from 'react';
import cvTemplates from '@/components/CV/CV';
import type { CvData } from '@/types/CvData';
import { cn } from '@/lib/utils/utils';

/** A4 width at 96dpi: matches the templates' w-[210mm]. */
export const A4_W = 793.7;
/** Printable height of one A4 page with the 9mm top/bottom print margins used by the PDF export. */
export const A4_CONTENT_H = (297 - 18) * 3.7795;

interface CvPaperProps {
  templateId: number;
  cv: CvData;
  /** Draw dashed lines where an A4 export is likely to break pages. */
  pageGuides?: boolean;
  /** Report the number of A4 pages the CV will occupy. */
  onPages?: (pages: number) => void;
  className?: string;
  /** Fixed scale instead of fit-to-width (used for thumbnails). */
  interactive?: boolean;
  /** Render something other than a CV template (e.g. the cover letter). */
  Component?: ComponentType<{ cvData: CvData }>;
}

/**
 * Renders the real template, scaled to the width of its container. The box
 * height tracks the scaled content, so short CVs stay short.
 */
export default function CvPaper({ templateId, cv, pageGuides, onPages, className, Component }: CvPaperProps) {
  const Template = Component ?? cvTemplates[templateId];
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);
  const [h, setH] = useState(0);

  useEffect(() => {
    const el = outer.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / A4_W);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = inner.current;
    if (!el) return;
    const update = () => {
      setH(el.offsetHeight);
      onPages?.(Math.max(1, Math.ceil(el.offsetHeight / A4_CONTENT_H - 0.02)));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [templateId]);

  if (!Template) return null;

  const guides = pageGuides ? Math.floor((h - 1) / A4_CONTENT_H) : 0;

  return (
    <div ref={outer} className={cn('relative w-full overflow-hidden bg-white', className)} style={{ height: h * scale || undefined }}>
      <div
        ref={inner}
        className="pointer-events-none absolute left-0 top-0 origin-top-left"
        style={{ width: `${A4_W}px`, transform: `scale(${scale})` }}
      >
        <Template cvData={cv} />
      </div>
      {Array.from({ length: guides }, (_, i) => (
        <div
          key={i}
          className="pointer-events-none absolute inset-x-0 border-t border-dashed border-primary/60"
          style={{ top: (i + 1) * A4_CONTENT_H * scale }}
        >
          <span className="absolute right-2 top-1 rounded bg-primary px-1.5 py-0.5 text-[10px] font-medium leading-none text-primary-foreground">
            Page {i + 2}
          </span>
        </div>
      ))}
    </div>
  );
}
