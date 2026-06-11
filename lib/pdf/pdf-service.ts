import type { CvData } from '@/types/CvData';
import { launchBrowser } from './chromium';

export interface GenerateCvPdfArgs {
  /** Absolute origin of the running app, e.g. https://app.example.com */
  origin: string;
  /** Template id (matches the index used by components/CV/CV.ts) */
  template: number;
  /** The CV data to render. Injected into the print page before any script runs. */
  cvData: CvData;
}

/**
 * Renders the dedicated print route in headless Chromium and exports it as a
 * real, vector PDF using Chromium's native print engine.
 *
 * The resulting PDF has:
 *  - selectable / searchable (ATS-friendly) text
 *  - embedded fonts
 *  - preserved background colors & gradients (printBackground + color-adjust)
 *  - a single continuous page (A4 width, height fits all content — no breaks)
 */
export async function generateCvPdf({
  origin,
  template,
  cvData,
}: GenerateCvPdfArgs): Promise<Buffer> {
  const browser = await launchBrowser();

  try {
    const context = await browser.newContext();
    const page = await context.newPage();

    // Inject the CV data BEFORE any page script runs so the print route can
    // render synchronously from window.__CV_DATA__ (no auth/cookie round-trip
    // is needed inside the headless browser).
    await page.addInitScript((data) => {
      (window as unknown as { __CV_DATA__?: CvData }).__CV_DATA__ = data as CvData;
    }, cvData);

    const url = `${origin}/print/${template}`;
    await page.goto(url, { waitUntil: 'networkidle', timeout: 30_000 });

    // The print page flips this flag once data is mounted and all fonts/images
    // have finished loading.
    await page.waitForSelector('[data-print-ready="true"]', { timeout: 30_000 });

    // Use the print stylesheet (color-adjust, backgrounds).
    await page.emulateMedia({ media: 'print' });

    // Measure the rendered CV so we can emit ONE continuous page instead of
    // paginated A4 sheets. Width stays at A4 (210mm); height grows to fit all
    // content, producing a single long page with no page breaks.
    const contentHeightPx = await page.evaluate(() => {
      const root = document.querySelector('.print-root') as HTMLElement | null;
      const el = root ?? document.documentElement;
      return Math.ceil(el.getBoundingClientRect().height);
    });

    const pdf = await page.pdf({
      width: '210mm',
      // px maps 1:1 to the rendered layout (96px/in); +1px guards against a
      // sub-pixel rounding overflow creating a stray blank page.
      height: `${contentHeightPx + 1}px`,
      printBackground: true,
      preferCSSPageSize: false,
      margin: { top: '0', right: '0', bottom: '0', left: '0' },
      pageRanges: '1',
    });

    return pdf;
  } finally {
    await browser.close();
  }
}
