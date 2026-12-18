import type { CvData } from '@/types/CvData';
import { launchBrowser } from './chromium';

export type PdfLayout = 'a4' | 'single';

export interface GenerateCvPdfArgs {
  /** Absolute origin of the running app, e.g. https://app.example.com */
  origin: string;
  /** Template id (see lib/cv/templates.ts). Ignored for the cover letter. */
  template: number;
  /** What to print: the CV (default) or the cover letter. */
  kind?: 'cv' | 'cover';
  cvData: CvData;
  layout?: PdfLayout;
}

/**
 * Renders the dedicated print route in headless Chromium and prints it with
 * Chromium's native engine: real vector text (selectable, searchable, ATS
 * friendly), embedded fonts and preserved colours.
 *
 * - `a4`:     A4 width, entries kept together across page breaks. When the
 *             content fits on one A4 page the page is trimmed to end where
 *             the content ends (no empty white below); longer CVs paginate
 *             on standard A4 pages.
 * - `single`: one continuous page that fits all content (nice for screens).
 */
export async function generateCvPdf({
  origin,
  template,
  cvData,
  layout = 'a4',
  kind = 'cv',
}: GenerateCvPdfArgs): Promise<Buffer> {
  const browser = await launchBrowser();

  try {
    const context = await browser.newContext();
    const page = await context.newPage();

    // Inject data before any page script runs; the print route reads it
    // synchronously, so no cookies or auth are needed inside the headless browser.
    await page.addInitScript((data) => {
      (window as unknown as { __CV_DATA__?: CvData }).__CV_DATA__ = data as CvData;
    }, cvData);

    const path = kind === 'cover' ? '/print/cover' : `/print/${template}`;
    await page.goto(`${origin}${path}?layout=${layout}`, { waitUntil: 'networkidle', timeout: 30_000 });
    await page.waitForSelector('[data-print-ready="true"]', { timeout: 30_000 });
    await page.emulateMedia({ media: 'print' });

    const contentHeightPx = await page.evaluate(() => {
      const root = document.querySelector('.print-root') as HTMLElement | null;
      return Math.ceil((root ?? document.documentElement).getBoundingClientRect().height);
    });

    if (layout === 'single') {
      return await page.pdf({
        width: '210mm',
        height: `${contentHeightPx + 1}px`,
        printBackground: true,
        margin: { top: '0', right: '0', bottom: '0', left: '0' },
        pageRanges: '1',
      });
    }

    // A4 with 9mm top/bottom margins: 279mm of printable height.
    // If the content fits on one page, trim the page to end where the
    // content ends instead of leaving empty space below it. The fixed
    // sidebar background layers (print.css) fill the trimmed page exactly,
    // margins included. Longer content keeps normal A4 pagination.
    const PX_PER_MM = 96 / 25.4;
    const printableHeightPx = 279 * PX_PER_MM;
    if (contentHeightPx <= printableHeightPx) {
      const pageHeightMm = contentHeightPx / PX_PER_MM + 18 + 0.5;
      return await page.pdf({
        width: '210mm',
        height: `${pageHeightMm.toFixed(2)}mm`,
        printBackground: true,
        margin: { top: '9mm', right: '0', bottom: '9mm', left: '0' },
        pageRanges: '1',
      });
    }

    return await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: { top: '9mm', right: '0', bottom: '9mm', left: '0' },
    });
  } finally {
    await browser.close();
  }
}
