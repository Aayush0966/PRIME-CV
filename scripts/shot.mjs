import { chromium } from 'playwright';

const ORIGIN = process.env.ORIGIN || 'http://localhost:3001';
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 1200 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto(`${ORIGIN}/tmpl-test`, { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(2000);
  await page.screenshot({ path: '/tmp/tmpl-test.png', fullPage: true });
  // Report each card's rendered pixel height to confirm they differ by content.
  const heights = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('h3'))
      .filter((h) => ['Developer','Modern','Minimalist','Creative','Extra'].includes(h.textContent || ''))
      .map((h) => {
        const card = h.closest('.group');
        const thumb = card?.querySelector('div.relative.overflow-hidden');
        return { title: h.textContent, thumbHeight: thumb ? Math.round(thumb.getBoundingClientRect().height) : null };
      });
  });
  console.log(JSON.stringify(heights, null, 2));
  console.log('pageerrors:', errors.length ? errors : 'none');
} finally {
  await browser.close();
}
