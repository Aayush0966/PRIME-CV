// Run against a production server with BASE_URL and optional CHROMIUM_PATH.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const url = process.env.BASE_URL || 'http://localhost:3100';
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
try {
  for (const [width, height] of [
    [320, 568],
    [667, 375],
    [390, 820],
    [1360, 820],
  ]) {
    const page = await browser.newPage({ viewport: { width, height } });
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto(url, { waitUntil: 'networkidle' });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    const canvas = await page.locator('main canvas').elementHandles();
    assert.ok(canvas.length <= 1);
    if (canvas.length) await page.locator('[data-ready] canvas').waitFor();
    const chapter = async (i) => {
      await page.locator('#chapter-' + i).evaluate((el) => el.scrollIntoView({ block: 'start' }));
    };
    await chapter(1);
    await page.getByRole('button', { name: 'Operations', exact: true }).first().click();
    await chapter(3);
    await page.getByLabel('Sample name').fill('Sam Lee');
    const preview = await page.locator('main [aria-hidden="true"]').first().boundingBox();
    assert.ok(
      preview && preview.y >= 63 && preview.y + preview.height <= height + 1,
      'Live CV should remain in view while editing',
    );
    await chapter(5);
    assert.equal(
      await page.locator('#chapter-5 a').getAttribute('href'),
      '/dashboard?role=business:operations&template=8',
    );
    await chapter(0);
    if (canvas.length)
      assert.ok(await canvas[0].evaluate((el) => el === document.querySelector('main canvas')));
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.locator('main canvas').waitFor({ state: 'detached' });
    await page.getByRole('link', { name: 'View templates' }).click();
    assert.equal(await page.locator('#templates > ul > li').count(), 8);
    assert.deepEqual(errors, []);
    await page.close();
    console.log('PASS landing at', width);
  }
} finally {
  await browser.close();
}
