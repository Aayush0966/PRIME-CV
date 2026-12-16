import { layoutPage, type PdfItem } from './layout';

export interface PdfText {
  lines: string[];
  /** Largest text on the first page. Usually the person's name. */
  nameHint?: string;
  pages: number;
}

const MAX_BYTES = 8 * 1024 * 1024;
const MAX_PAGES = 8;

export class ImportError extends Error {}

/** Reads a PDF entirely in the browser. The file never leaves the device. */
export async function readPdf(file: File): Promise<PdfText> {
  if (file.size > MAX_BYTES) throw new ImportError('That PDF is larger than 8 MB.');
  const bytes = new Uint8Array(await file.arrayBuffer());
  if (String.fromCharCode(...bytes.slice(0, 5)) !== '%PDF-') throw new ImportError('That file is not a PDF.');

  const { getDocumentProxy } = await import('unpdf');
  let pdf;
  try {
    pdf = await getDocumentProxy(bytes);
  } catch {
    throw new ImportError('Could not open that PDF. It may be damaged or password protected.');
  }

  const lines: string[] = [];
  let nameHint: PdfText['nameHint'];
  try {
    const pages = Math.min(pdf.numPages, MAX_PAGES);
    for (let n = 1; n <= pages; n++) {
      const page = await pdf.getPage(n);
      const view = page.getViewport({ scale: 1 });
      const content = await page.getTextContent();
      const items: PdfItem[] = [];
      for (const it of content.items) {
        if (!('str' in it)) continue;
        const t = it.transform as number[];
        items.push({ str: it.str, x: t[4], y: t[5], w: it.width, h: it.height || Math.hypot(t[2], t[3]) });
      }
      const laid = layoutPage(items, view.width);
      if (n === 1 && laid.biggest && laid.biggest.size >= laid.medianSize * 1.25) nameHint = laid.biggest.text;
      lines.push(...laid.lines);
    }
    if (!lines.join('').trim()) {
      throw new ImportError('This PDF has no selectable text, so it looks like a scan. Scanned PDFs are not supported yet.');
    }
    return { lines, nameHint, pages: pdf.numPages };
  } finally {
    await pdf.loadingTask?.destroy?.();
  }
}
