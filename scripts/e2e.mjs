// End-to-end smoke test. Run against a running app:
//   pnpm build && pnpm start -p 3100   (in another terminal)
//   BASE_URL=http://localhost:3100 pnpm e2e
// Needs Playwright browsers. Set PDF_CHROMIUM_PATH on the server for PDF export.
import { chromium } from 'playwright';

const BASE = process.env.BASE_URL || 'http://localhost:3100';
const results = [];
const check = (name, ok, extra = '') => {
  results.push(ok);
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${extra ? '  ' + extra : ''}`);
};

const browser = await chromium.launch(
  process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {},
);
const ctx = await browser.newContext({ viewport: { width: 1366, height: 850 } });
const page = await ctx.newPage();
const errors = [];
// Requests aborted by our own page.goto()/reload() are expected, not bugs.
const benign = /Failed to fetch|Load failed|net::ERR_ABORTED/;
page.on('pageerror', (e) => !benign.test(e.message) && errors.push(e.message));
page.on('console', (m) => m.type() === 'error' && !benign.test(m.text()) && errors.push(m.text()));

// 1. Public pages render without an account
for (const path of ['/', '/signin', '/signup', '/forgot-password', '/terms', '/privacy']) {
  const res = await page.goto(BASE + path, { waitUntil: 'load' });
  check(`GET ${path} is 200`, res?.status() === 200);
}

// 2. Editor works as a guest: starter dialog -> role -> edit -> persists
await page.goto(BASE + '/dashboard', { waitUntil: 'load' });
const dialog = page.getByRole('dialog');
await dialog.waitFor({ timeout: 10000 });
await dialog.getByRole('button', { name: /^Developer/ }).click();
await dialog.getByRole('button', { name: /Frontend/ }).first().click();
await page.getByRole('button', { name: 'About you' }).first().click();
const first = page.getByLabel('First name');
await first.fill('Test');
await page.waitForTimeout(700);
await page.reload({ waitUntil: 'load' });
check('edits persist after reload (guest)', (await page.getByLabel('First name').inputValue()) === 'Test');

// 3. Deep links
await page.goto(BASE + '/dashboard?role=designer:ui-ux&template=7', { waitUntil: 'load' });
await page.waitForTimeout(800);
check('deep link ?role= loads designer content', /design/i.test(await page.locator('body').innerText()));

// 4. PDF export needs no login
const res = await page.request.post(BASE + '/api/pdf', {
  data: {
    template: 1,
    layout: 'a4',
    cvData: {
      profile: { firstName: 'Test', lastName: 'User', jobTitle: 'Engineer', summary: 'Hello.' },
      contact: { email: 't@example.com' },
    },
  },
});
const type = res.headers()['content-type'] || '';
check('POST /api/pdf returns a PDF to a guest', res.status() === 200 && type.includes('application/pdf'), `${res.status()} ${type}`);

// 5. Protected area still guarded, AI route not an open proxy
const s = await page.request.get(BASE + '/settings', { maxRedirects: 0 });
check('/settings redirects when signed out', [301, 302, 303, 307, 308].includes(s.status()), String(s.status()));
const bad = await page.request.post(BASE + '/api/ai', { data: { prompt: 'say hi' } });
// 4xx (invalid body) or 501 (no AI provider configured): both mean it is not an open proxy.
check('/api/ai rejects arbitrary prompts', bad.status() >= 400 && bad.status() <= 501, String(bad.status()));

check('no console or page errors', errors.length === 0, errors.slice(0, 3).join(' | '));
await browser.close();
const failed = results.filter((r) => !r).length;
console.log(`\n${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
