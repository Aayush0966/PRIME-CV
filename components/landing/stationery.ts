import type { RolePreset } from '@/lib/cv/roles';

const escapeText = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const ink = '#113c40';

// Three matching strips form a continuous illustration in CSS and on the meshes.
export function artwork(preset: RolePreset, name: string, colour = '#ed5420') {
  const line = (y: number, title: string) =>
    `<text x="52" y="${y}" fill="${colour}" font-weight="bold" font-size="18" letter-spacing="3">${title}</text><path stroke="#afbfba" d="M52 ${y + 16}H748"/>`;
  const copy = (y: number, value: string, size = 22, bold = false) => {
    const width = Math.ceil(value.length * size * 0.52);
    const limit = y === 125 ? 430 : 680;
    return `<text x="52" y="${y}" font-size="${size}" font-weight="${bold ? 700 : 400}" ${width > limit ? 'textLength="' + limit + '" lengthAdjust="spacingAndGlyphs"' : ''}>${escapeText(value)}</text>`;
  };
  const lines = (y: number, value: string) => {
    const rows: string[] = [];
    for (const word of value.split(' ')) {
      if (!rows.length || rows[rows.length - 1].length + word.length > 62) rows.push(word);
      else rows[rows.length - 1] += ' ' + word;
    }
    return rows
      .slice(0, 3)
      .map((v, i) => copy(y + i * 32, v, 21))
      .join('');
  };
  const burst = Array.from(
    { length: 18 },
    (_, i) => `<rect transform="rotate(${20 * i})" x="-8" width="16" height="87"/>`,
  ).join('');
  const parts = [
    `<path fill="${colour}" d="M0 0H800V16H0Z"/><g transform="translate(658 134)" fill="${colour}">${burst}</g>
 ${copy(125, name || 'Your name', Math.min(78, 780 / (name.length || 9)), true)}
 ${copy(181, preset.jobTitle, 34)}
 ${copy(239, 'Kathmandu, Nepal     /     hello@example.com', 20)}
 <path stroke="${ink}" stroke-width="3" d="M52 278H748"/>
 ${line(340, 'EXPERIENCE')}`,
    `${copy(421, preset.jobTitle + '   /   Studio North', 29, true)}
 ${copy(462, '2023 — Present', 20)}
 ${lines(518, preset.bullets[0])}
 ${line(660, preset.projects.length ? 'SELECTED PROJECT' : 'ACHIEVEMENT')}
 ${copy(728, preset.projects[0]?.title ?? 'Operational efficiency', 28, true)}`,
    `${lines(779, preset.projects[0]?.description ?? preset.bullets[1])}
 ${line(922, 'SKILLS')}
 ${copy(987, preset.skills.slice(0, 4).join('  /  '), 24, true)}
 <path stroke="${ink}" d="M52 1045H748"/>
 ${copy(1092, 'Portfolio     /     LinkedIn', 19)}
 <text x="702" y="1092" font-size="20">01</text>`,
  ];
  const svg = (part: string, top: number, height: number) =>
    'data:image/svg+xml;charset=utf-8,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="${height}" viewBox="0 ${top} 800 ${height}"><rect width="800" height="1131" fill="#fffef9"/><g font-family="Arial,sans-serif" fill="${ink}">${part}</g></svg>`,
    );
  const strips = parts.map((part, i) => svg(part, i * 377, 377));
  // Secondary studies of the same content, with a coloured rail and a masthead.
  const body = parts.slice(1).join('');
  const sidebar = svg(
    `<rect width="230" height="1131" fill="#125550"/><g fill="white">${copy(110, 'SKILLS', 24, true)}${preset.skills
      .slice(0, 4)
      .map((v, i) => copy(180 + i * 46, v.slice(0, 16), 17))
      .join('')}</g><g transform="translate(238 40) scale(.68)">${parts.join('')}</g>`,
    0,
    1131,
  );
  const masthead = svg(
    `<rect width="800" height="270" fill="#193346"/><g fill="white" font-family="Georgia,serif">${copy(125, name || 'Your name', 48, true)}${copy(188, preset.jobTitle, 30)}</g>${line(340, 'EXPERIENCE')}${body}`,
    0,
    1131,
  );
  return [...strips, sidebar, masthead];
}
