/**
 * Rebuilds reading-order lines from positioned PDF text. PDF content streams are
 * painted in whatever order the producer chose, so line order must come from
 * geometry: group by baseline, detect a column gutter, read each column top to
 * bottom. Pure functions, so they can be tested without a browser.
 */

export interface PdfItem {
  str: string;
  x: number;
  y: number; // baseline, PDF coordinates (origin bottom-left)
  w: number;
  h: number; // font height
}

export interface LaidOutPage {
  lines: string[];
  /** Text of the largest-font line on the page, with its size. */
  biggest?: { text: string; size: number };
  medianSize: number;
}

const median = (xs: number[]) => {
  if (!xs.length) return 10;
  const s = [...xs].sort((a, b) => a - b);
  return s[Math.floor(s.length / 2)];
};

function groupRows(items: PdfItem[]): PdfItem[][] {
  const sorted = [...items].sort((a, b) => b.y - a.y || a.x - b.x);
  const rows: PdfItem[][] = [];
  for (const it of sorted) {
    const row = rows[rows.length - 1];
    const tol = Math.max(2, Math.min(it.h, row?.[0]?.h ?? it.h) * 0.45);
    if (row && Math.abs(row[0].y - it.y) <= tol) row.push(it);
    else rows.push([it]);
  }
  return rows;
}

/** Marks a wider-than-word gap. The parser turns it into a separator for skills and a plain space elsewhere. */
export const SOFT_GAP = '\uE000';

function rowText(row: PdfItem[]): string {
  const cells = [...row].sort((a, b) => a.x - b.x);
  let out = '';
  let prevEnd = -Infinity;
  for (const c of cells) {
    const t = c.str;
    if (!t) continue;
    const gap = c.x - prevEnd;
    if (out) {
      if (gap > c.h * 2.4) out += '\t';
      // A gap clearly wider than a word space usually separates chips or list items.
      else if (gap > c.h * 0.5 && !out.endsWith(' ') && !t.startsWith(' ')) out += SOFT_GAP;
      else if (gap > c.h * 0.1 && !out.endsWith(' ') && !t.startsWith(' ')) out += ' ';
    }
    out += t;
    prevEnd = c.x + c.w;
  }
  return out.replace(/[ ]{2,}/g, ' ').replace(/ *\t */g, '\t').replace(/ *\uE000 */g, SOFT_GAP).trim();
}

/** x-range of the page that no text row crosses: a gutter between two columns. */
export function findGutter(items: PdfItem[], pageW: number): number | null {
  if (items.length < 12) return null;
  const rows = groupRows(items);
  if (rows.length < 6) return null;
  const lo = Math.floor(pageW * 0.12);
  const hi = Math.ceil(pageW * 0.88);
  const step = 2;
  const crossed = new Array(Math.ceil((hi - lo) / step)).fill(0);

  for (const row of rows) {
    const cells = [...row].sort((a, b) => a.x - b.x);
    // A text span covers its own box and any gap smaller than a word space.
    const spans: Array<[number, number]> = [];
    for (const c of cells) {
      const last = spans[spans.length - 1];
      if (last && c.x - last[1] <= c.h * 1.2) last[1] = Math.max(last[1], c.x + c.w);
      else spans.push([c.x, c.x + c.w]);
    }
    for (const [a, b] of spans) {
      for (let x = Math.max(lo, Math.floor(a)); x < Math.min(hi, Math.ceil(b)); x += step) {
        const i = Math.floor((x - lo) / step);
        if (i >= 0 && i < crossed.length) crossed[i]++;
      }
    }
  }

  const limit = Math.max(1, Math.floor(rows.length * 0.04));
  let best: [number, number] | null = null;
  let start = -1;
  for (let i = 0; i <= crossed.length; i++) {
    const free = i < crossed.length && crossed[i] <= limit;
    if (free && start === -1) start = i;
    if (!free && start !== -1) {
      if (!best || i - start > best[1] - best[0]) best = [start, i];
      start = -1;
    }
  }
  if (!best || (best[1] - best[0]) * step < 8) return null;
  const gx = lo + ((best[0] + best[1]) / 2) * step;
  const left = items.filter((i) => i.x + i.w / 2 < gx).length;
  const right = items.length - left;
  // Both sides must carry real content, or it is just a ragged right edge.
  return left >= items.length * 0.15 && right >= items.length * 0.15 ? gx : null;
}

export function layoutPage(rawItems: PdfItem[], pageW: number): LaidOutPage {
  const items = rawItems.filter((i) => i.str.trim().length > 0 || i.str === ' ').map((i) => ({ ...i, h: i.h || 10 }));
  const real = items.filter((i) => i.str.trim());
  const sizes = real.map((i) => i.h);
  const medianSize = median(sizes);

  const gutter = findGutter(real, pageW);
  const columns: PdfItem[][] = gutter === null ? [items] : [items.filter((i) => i.x + i.w / 2 < gutter), items.filter((i) => i.x + i.w / 2 >= gutter)];

  const lines: string[] = [];
  let biggest: LaidOutPage['biggest'];
  for (const col of columns) {
    for (const row of groupRows(col)) {
      const text = rowText(row);
      if (!text) continue;
      lines.push(text);
      const size = Math.max(...row.filter((r) => r.str.trim()).map((r) => r.h));
      if (Number.isFinite(size) && (!biggest || size > biggest.size)) biggest = { text: text.split('\t')[0].trim(), size };
    }
  }
  return { lines, biggest, medianSize };
}
