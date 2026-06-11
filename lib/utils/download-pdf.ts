'use client';

import type { CvData } from '@/types/CvData';

/**
 * Requests a server-generated PDF for the given template + CV data and triggers
 * a browser download. The PDF is produced by Chromium via Playwright on the
 * server (see app/api/pdf/route.ts), so the output is a real, ATS-friendly PDF
 * with selectable text and embedded fonts.
 */
export async function downloadCvPdf(
  template: number,
  cvData: CvData,
): Promise<void> {
  const response = await fetch('/api/pdf', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ template, cvData }),
  });

  if (!response.ok) {
    const message = await response
      .json()
      .then((data) => data?.error)
      .catch(() => null);
    throw new Error(message || 'Failed to generate PDF');
  }

  const blob = await response.blob();
  const url = URL.createObjectURL(blob);

  const safeName = (cvData.profile?.firstName || 'cv')
    .replace(/[^a-z0-9_-]/gi, '_')
    .toLowerCase();

  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `${safeName}_resume.pdf`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();

  URL.revokeObjectURL(url);
}
