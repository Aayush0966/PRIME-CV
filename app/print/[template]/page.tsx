'use client';

import { useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import cvTemplates from '@/components/CV/CV';
import { loadCv } from '@/lib/cv/storage';
import type { CvData } from '@/types/CvData';

declare global {
  interface Window {
    /** Injected by the Playwright PDF service before any page script runs. */
    __CV_DATA__?: CvData;
  }
}

/**
 * Print view. Used two ways:
 *  1. Headless Chromium (PDF export): data arrives via `window.__CV_DATA__`.
 *  2. A person clicking "Print": data comes from this browser's local copy, and
 *     with `?autoprint=1` the print dialog opens as soon as everything is laid out.
 *
 * `data-print-ready="true"` is set once fonts and images have loaded.
 */
export default function PrintPage() {
  const params = useParams<{ template: string }>();
  const search = useSearchParams();
  const templateId = Number(params?.template);
  const paged = search.get('layout') !== 'single';
  const autoprint = search.get('autoprint') === '1';

  const [cvData, setCvData] = useState<CvData | null>(null);
  const [ready, setReady] = useState(false);

  // Always render light, regardless of the app theme.
  useEffect(() => {
    document.documentElement.classList.remove('dark');
  }, []);

  useEffect(() => {
    setCvData(window.__CV_DATA__ ?? loadCv());
  }, []);

  useEffect(() => {
    if (!cvData) return;
    let cancelled = false;

    (async () => {
      try {
        await document.fonts?.ready;
      } catch {
        /* document.fonts may be unavailable */
      }
      await Promise.all(
        Array.from(document.images).map((img) =>
          img.complete
            ? Promise.resolve()
            : new Promise<void>((resolve) => {
                img.addEventListener('load', () => resolve(), { once: true });
                img.addEventListener('error', () => resolve(), { once: true });
              }),
        ),
      );

      // Let the page background follow the template so no white strips show
      // around coloured or paper-tinted designs.
      const first = document.querySelector('.print-root > *') as HTMLElement | null;
      if (first) {
        const bg = getComputedStyle(first).backgroundColor;
        if (bg && bg !== 'rgba(0, 0, 0, 0)') {
          document.body.style.background = bg;
          document.documentElement.style.background = bg;
        }
      }

      requestAnimationFrame(() => {
        if (cancelled) return;
        setReady(true);
        if (autoprint) setTimeout(() => window.print(), 250);
      });
    })();

    return () => {
      cancelled = true;
    };
  }, [cvData, autoprint]);

  const Template = cvTemplates[templateId];

  if (!Template) return <div data-print-status="unknown-template" className="p-8 font-sans">Unknown template.</div>;
  if (!cvData) {
    return (
      <div data-print-status="loading" className="p-8 font-sans text-sm text-neutral-600">
        No CV found in this browser. Open the editor first.
      </div>
    );
  }

  return (
    <div className={`print-root ${paged ? 'print-paged' : 'print-single'}`} data-print-ready={ready ? 'true' : 'false'}>
      <Template cvData={cvData} />
    </div>
  );
}
