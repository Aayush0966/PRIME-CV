'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import cvTemplates from '@/components/CV/CV';
import type { CvData } from '@/types/CvData';

declare global {
  interface Window {
    /** Injected by the Playwright PDF service before any page script runs. */
    __CV_DATA__?: CvData;
  }
}

/**
 * Print view rendered inside headless Chromium for PDF export.
 *
 * Data is normally injected via `window.__CV_DATA__` by the PDF service. When
 * the route is opened directly in a browser (manual preview / debugging) it
 * falls back to the authenticated `/api/cvData` endpoint.
 *
 * Once data is mounted and all fonts + images have loaded, it sets
 * `data-print-ready="true"`, which the PDF service waits for before printing.
 */
export default function PrintPage() {
  const params = useParams<{ template: string }>();
  const templateId = Number(params?.template);

  const [cvData, setCvData] = useState<CvData | null>(null);
  const [ready, setReady] = useState(false);

  // Force a light render regardless of the user's app theme.
  useEffect(() => {
    document.documentElement.classList.remove('dark');
  }, []);

  // Resolve the CV data: injected first, API fallback for manual preview.
  useEffect(() => {
    let active = true;

    const resolveData = async () => {
      if (typeof window !== 'undefined' && window.__CV_DATA__) {
        setCvData(window.__CV_DATA__);
        return;
      }

      try {
        const res = await fetch('/api/cvData');
        if (res.ok) {
          const json = await res.json();
          if (active) setCvData(json?.cvData?.data ?? null);
        }
      } catch {
        // No data available; the loading sentinel stays in place.
      }
    };

    resolveData();
    return () => {
      active = false;
    };
  }, []);

  // Signal readiness only after fonts + images are fully loaded.
  useEffect(() => {
    if (!cvData) return;

    let cancelled = false;

    const markReady = async () => {
      try {
        await document.fonts?.ready;
      } catch {
        // document.fonts may be unavailable; continue regardless.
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

      if (!cancelled) {
        // One frame so the final layout is painted before we flag readiness.
        requestAnimationFrame(() => !cancelled && setReady(true));
      }
    };

    markReady();
    return () => {
      cancelled = true;
    };
  }, [cvData]);

  const Template = cvTemplates[templateId];

  if (!Template || !cvData) {
    return <div data-print-status="loading" />;
  }

  return (
    <div className="print-root" data-print-ready={ready ? 'true' : 'false'}>
      <Template cvData={cvData} />
    </div>
  );
}
