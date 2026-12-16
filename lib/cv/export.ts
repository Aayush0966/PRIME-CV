import type { CvData } from '@/types/CvData';
import { parseCv } from './schema';
import { contactItems, fileSafeName, fullName, prettyUrl } from './format';
import { saveCv } from './storage';
import { coverToText, greeting, signoff } from './cover';

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

// ---------------------------------------------------------------------------
// PDF

export type PdfLayout = 'a4' | 'single';

/** Server-rendered, text-selectable PDF. Works for guests. */
export async function exportPdf(templateId: number, cv: CvData, layout: PdfLayout) {
  const res = await fetch('/api/pdf', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ template: templateId, cvData: cv, layout }),
  });
  if (!res.ok) {
    const msg = await res.json().then((j) => j?.error).catch(() => null);
    throw new Error(msg || 'Could not generate the PDF.');
  }
  downloadBlob(await res.blob(), `${fileSafeName(cv)}_cv.pdf`);
}

/** Server-rendered cover letter PDF. */
export async function exportCoverPdf(cv: CvData) {
  const res = await fetch('/api/pdf', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ kind: 'cover', cvData: cv }),
  });
  if (!res.ok) {
    const msg = await res.json().then((j) => j?.error).catch(() => null);
    throw new Error(msg || 'Could not generate the PDF.');
  }
  downloadBlob(await res.blob(), `${fileSafeName(cv)}_cover_letter.pdf`);
}

/** Opens the browser's own print dialog on the print view ("Save as PDF" works offline-ish). */
export function printCv(templateId: number, cv: CvData, layout: PdfLayout) {
  saveCv(cv); // the print view reads this browser's local copy
  window.open(`/print/${templateId}?autoprint=1&layout=${layout}`, '_blank', 'noopener');
}

// ---------------------------------------------------------------------------
// Backup & restore

export function exportJson(cv: CvData) {
  const payload = JSON.stringify({ app: 'primecv', version: 2, exportedAt: new Date().toISOString(), cv }, null, 2);
  downloadBlob(new Blob([payload], { type: 'application/json' }), `${fileSafeName(cv)}_primecv.json`);
}

export async function importJson(file: File): Promise<CvData> {
  if (file.size > 2_000_000) throw new Error('That file is too large to be a CV backup.');
  let raw: unknown;
  try {
    raw = JSON.parse(await file.text());
  } catch {
    throw new Error('That file is not valid JSON.');
  }
  const candidate = (raw as { cv?: unknown })?.cv ?? raw;
  const parsed = parseCv(candidate);
  if (!parsed.ok) throw new Error(parsed.error);
  return parsed.data;
}

// ---------------------------------------------------------------------------
// Plain text & Markdown (paste into job portals)

export function toText(cv: CvData): string {
  const out: string[] = [];
  const h = (t: string) => out.push('', t.toUpperCase(), '-'.repeat(t.length));
  out.push(fullName(cv).toUpperCase());
  if (cv.profile.jobTitle) out.push(cv.profile.jobTitle);
  const contact = contactItems(cv);
  if (contact.length) out.push(contact.join(' | '));
  if (cv.profile.about) { h('Summary'); out.push(cv.profile.about); }
  if (cv.hardSkills.length || cv.softSkills.length) {
    h('Skills');
    if (cv.hardSkills.length) out.push(`Technical: ${cv.hardSkills.join(', ')}`);
    if (cv.softSkills.length) out.push(`Professional: ${cv.softSkills.join(', ')}`);
  }
  if (cv.experience.length) {
    h('Experience');
    cv.experience.forEach((e) => {
      out.push('', `${e.title}${e.company ? `, ${e.company}` : ''}${e.period ? ` (${e.period})` : ''}`);
      e.achievements.forEach((a) => out.push(`- ${a}`));
    });
  }
  if (cv.projects.length) {
    h('Projects');
    cv.projects.forEach((p) => {
      out.push('', `${p.title}${p.period ? ` (${p.period})` : ''}`);
      if (p.description) out.push(p.description);
      if (p.technologies.length) out.push(`Stack: ${p.technologies.join(', ')}`);
      const links = [p.projectUrl, p.githubUrl].map(prettyUrl).filter(Boolean);
      if (links.length) out.push(links.join('  '));
    });
  }
  if (cv.education.length) {
    h('Education');
    cv.education.forEach((e) =>
      out.push(`${[e.degree, e.institution].filter(Boolean).join(', ')}${e.period ? ` (${e.period})` : ''}${e.gpa ? `, GPA ${e.gpa}` : ''}`),
    );
  }
  if (cv.certifications?.length) {
    h('Certifications');
    cv.certifications.forEach((c) => out.push(`${c.title}${c.issuer ? `, ${c.issuer}` : ''}${c.year ? ` (${c.year})` : ''}`));
  }
  if (cv.awards.length) {
    h('Awards');
    cv.awards.forEach((a) => out.push(`${a.title}${a.year ? ` (${a.year})` : ''}`));
  }
  if (cv.languages.length) { h('Languages'); out.push(cv.languages.map((l) => `${l.name} (${l.level})`).join(', ')); }
  return out.join('\n').trim() + '\n';
}

export function toMarkdown(cv: CvData): string {
  const out: string[] = [`# ${fullName(cv)}`];
  if (cv.profile.jobTitle) out.push(`**${cv.profile.jobTitle}**`);
  const contact = contactItems(cv);
  if (contact.length) out.push('', contact.join(' · '));
  if (cv.profile.about) out.push('', '## Summary', cv.profile.about);
  if (cv.hardSkills.length || cv.softSkills.length) {
    out.push('', '## Skills');
    if (cv.hardSkills.length) out.push(`**Technical:** ${cv.hardSkills.join(', ')}`);
    if (cv.softSkills.length) out.push('', `**Professional:** ${cv.softSkills.join(', ')}`);
  }
  if (cv.experience.length) {
    out.push('', '## Experience');
    cv.experience.forEach((e) => {
      out.push('', `### ${e.title}${e.company ? ` · ${e.company}` : ''}`, e.period ? `*${e.period}*` : '');
      e.achievements.forEach((a) => out.push(`- ${a}`));
    });
  }
  if (cv.projects.length) {
    out.push('', '## Projects');
    cv.projects.forEach((p) => {
      out.push('', `### ${p.title}${p.period ? ` (${p.period})` : ''}`);
      if (p.description) out.push(p.description);
      if (p.technologies.length) out.push(`*${p.technologies.join(', ')}*`);
    });
  }
  if (cv.education.length) {
    out.push('', '## Education');
    cv.education.forEach((e) => out.push(`- **${e.degree || e.institution}**${e.degree ? `, ${e.institution}` : ''}${e.period ? ` (${e.period})` : ''}`));
  }
  if (cv.languages.length) out.push('', '## Languages', cv.languages.map((l) => `${l.name} (${l.level})`).join(', '));
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
}

export function exportText(cv: CvData, kind: 'txt' | 'md') {
  const body = kind === 'md' ? toMarkdown(cv) : toText(cv);
  downloadBlob(new Blob([body], { type: 'text/plain;charset=utf-8' }), `${fileSafeName(cv)}_cv.${kind}`);
}

// ---------------------------------------------------------------------------
// Word (.docx): single column, standard headings, real bullets. ATS friendly and
// easy to hand-edit in Word or Google Docs.

export async function exportDocx(cv: CvData) {
  const { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, TabStopType, BorderStyle } = await import('docx');

  const FONT = 'Calibri';
  const INK = '1F1F1F';
  const MUTED = '595959';
  const RIGHT = 10300; // twips: right tab stop near the right margin of an A4 page with 0.8" margins

  const heading = (text: string) =>
    new Paragraph({
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 240, after: 80 },
      border: { bottom: { color: 'BFBFBF', space: 2, style: BorderStyle.SINGLE, size: 6 } },
      children: [new TextRun({ text: text.toUpperCase(), bold: true, size: 22, font: FONT, color: INK })],
    });

  const titleLine = (left: string, right?: string, sub?: string) => [
    new Paragraph({
      tabStops: [{ type: TabStopType.RIGHT, position: RIGHT }],
      spacing: { before: 120 },
      keepNext: true,
      children: [
        new TextRun({ text: left, bold: true, size: 22, font: FONT, color: INK }),
        ...(right ? [new TextRun({ text: `\t${right}`, size: 20, font: FONT, color: MUTED })] : []),
      ],
    }),
    ...(sub ? [new Paragraph({ keepNext: true, children: [new TextRun({ text: sub, italics: true, size: 21, font: FONT, color: MUTED })] })] : []),
  ];

  const bullet = (text: string) =>
    new Paragraph({ bullet: { level: 0 }, spacing: { after: 30 }, children: [new TextRun({ text, size: 21, font: FONT, color: INK })] });

  const body = (text: string) =>
    new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text, size: 21, font: FONT, color: INK })] });

  const children: InstanceType<typeof Paragraph>[] = [];
  children.push(
    new Paragraph({
      alignment: AlignmentType.LEFT,
      children: [new TextRun({ text: fullName(cv) || 'Your Name', bold: true, size: 40, font: FONT, color: INK })],
    }),
  );
  if (cv.profile.jobTitle) children.push(new Paragraph({ children: [new TextRun({ text: cv.profile.jobTitle, size: 24, font: FONT, color: MUTED })] }));
  const contact = contactItems(cv);
  if (contact.length) children.push(new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text: contact.join('  |  '), size: 20, font: FONT, color: MUTED })] }));

  if (cv.profile.about) { children.push(heading('Summary'), body(cv.profile.about)); }
  if (cv.hardSkills.length || cv.softSkills.length) {
    children.push(heading('Skills'));
    if (cv.hardSkills.length) children.push(new Paragraph({ children: [new TextRun({ text: 'Technical: ', bold: true, size: 21, font: FONT }), new TextRun({ text: cv.hardSkills.join(', '), size: 21, font: FONT })] }));
    if (cv.softSkills.length) children.push(new Paragraph({ children: [new TextRun({ text: 'Professional: ', bold: true, size: 21, font: FONT }), new TextRun({ text: cv.softSkills.join(', '), size: 21, font: FONT })] }));
  }
  if (cv.experience.length) {
    children.push(heading('Experience'));
    cv.experience.forEach((e) => {
      children.push(...titleLine(e.title, e.period, e.company));
      e.achievements.forEach((a) => children.push(bullet(a)));
    });
  }
  if (cv.projects.length) {
    children.push(heading('Projects'));
    cv.projects.forEach((p) => {
      children.push(...titleLine(p.title, p.period, p.technologies.join(', ') || undefined));
      if (p.description) children.push(body(p.description));
      const links = [p.projectUrl, p.githubUrl].map(prettyUrl).filter(Boolean);
      if (links.length) children.push(new Paragraph({ children: [new TextRun({ text: links.join('   '), size: 20, font: FONT, color: MUTED })] }));
    });
  }
  if (cv.education.length) {
    children.push(heading('Education'));
    cv.education.forEach((e) => children.push(...titleLine(e.degree || e.institution, e.period, e.degree ? `${e.institution}${e.gpa ? ` · GPA ${e.gpa}` : ''}` : e.gpa ? `GPA ${e.gpa}` : undefined)));
  }
  if (cv.certifications?.length) {
    children.push(heading('Certifications'));
    cv.certifications.forEach((c) => children.push(bullet(`${c.title}${c.issuer ? `, ${c.issuer}` : ''}${c.year ? ` (${c.year})` : ''}`)));
  }
  if (cv.awards.length) {
    children.push(heading('Awards'));
    cv.awards.forEach((a) => children.push(bullet(`${a.title}${a.year ? ` (${a.year})` : ''}`)));
  }
  if (cv.languages.length) { children.push(heading('Languages'), body(cv.languages.map((l) => `${l.name} (${l.level})`).join(', '))); }

  const doc = new Document({
    creator: 'PRIME CV',
    title: `${fullName(cv)} CV`,
    styles: { default: { document: { run: { font: FONT, size: 21 } } } },
    sections: [{ properties: { page: { margin: { top: 900, bottom: 900, left: 1000, right: 1000 } } }, children }],
  });

  downloadBlob(await Packer.toBlob(doc), `${fileSafeName(cv)}_cv.docx`);
}

// ---------------------------------------------------------------------------
// Photos: resized in the browser and stored inside the CV, so a profile photo
// needs neither an account nor an upload to a third-party service.

export async function photoToDataUrl(file: File, max = 480, quality = 0.84): Promise<string> {
  if (!/^image\/(png|jpe?g|webp)$/i.test(file.type)) throw new Error('Use a JPG, PNG or WebP image.');
  if (file.size > 12_000_000) throw new Error('That image is too large. Choose one under 12 MB.');

  const bitmap = await createImageBitmap(file);
  const side = Math.min(bitmap.width, bitmap.height);
  const scale = Math.min(1, max / side);
  const size = Math.round(side * scale);
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Your browser cannot process images.');
  // Centre-crop to a square so every template can show it without distortion.
  const sx = (bitmap.width - side) / 2;
  const sy = (bitmap.height - side) / 2;
  ctx.drawImage(bitmap, sx, sy, side, side, 0, 0, size, size);
  bitmap.close?.();
  return canvas.toDataURL('image/jpeg', quality);
}

// ---------------------------------------------------------------------------
// Cover letter (text and Word)

export function exportCoverText(cv: CvData) {
  downloadBlob(new Blob([coverToText(cv)], { type: 'text/plain;charset=utf-8' }), `${fileSafeName(cv)}_cover_letter.txt`);
}

export async function exportCoverDocx(cv: CvData) {
  const { Document, Packer, Paragraph, TextRun, BorderStyle } = await import('docx');
  const FONT = 'Calibri';
  const items = contactItems(cv, ['email', 'phone', 'address', 'linkedin', 'portfolio', 'website']);
  const paras = (cv.coverLetter?.body ?? '').split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  const t = cv.target;

  const doc = new Document({
    creator: fullName(cv) || 'Prime CV',
    title: `Cover letter, ${fullName(cv)}`,
    sections: [
      {
        properties: { page: { margin: { top: 1134, bottom: 1134, left: 1304, right: 1304 } } },
        children: [
          new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: fullName(cv) || 'Your Name', bold: true, size: 40, font: FONT })] }),
          ...(cv.profile.jobTitle ? [new Paragraph({ children: [new TextRun({ text: cv.profile.jobTitle, size: 24, color: '595959', font: FONT })] })] : []),
          new Paragraph({
            spacing: { before: 60, after: 240 },
            border: { bottom: { color: '1F1F1F', space: 6, style: BorderStyle.SINGLE, size: 12 } },
            children: [new TextRun({ text: items.join('  ·  '), size: 19, color: '595959', font: FONT })],
          }),
          new Paragraph({ spacing: { after: 200 }, children: [new TextRun({ text: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }), size: 21, color: '595959', font: FONT })] }),
          ...[cv.coverLetter?.recipient, t?.company, t?.role ? `Re: ${t.role}` : ''].filter(Boolean).map(
            (line) => new Paragraph({ children: [new TextRun({ text: String(line), size: 22, font: FONT })] }),
          ),
          new Paragraph({ spacing: { before: 240, after: 160 }, children: [new TextRun({ text: greeting(cv), bold: true, size: 22, font: FONT })] }),
          ...paras.map((p) => new Paragraph({ spacing: { after: 160, line: 300 }, children: [new TextRun({ text: p, size: 22, font: FONT })] })),
          new Paragraph({ spacing: { before: 240 }, children: [new TextRun({ text: signoff(cv), size: 22, font: FONT })] }),
          new Paragraph({ spacing: { before: 360 }, children: [new TextRun({ text: fullName(cv), bold: true, size: 22, font: FONT })] }),
        ],
      },
    ],
  });
  downloadBlob(await Packer.toBlob(doc), `${fileSafeName(cv)}_cover_letter.docx`);
}
