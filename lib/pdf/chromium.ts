import type { Browser } from 'playwright-core';

/**
 * Cross-environment Chromium launcher.
 *
 * - Serverless (Vercel / AWS Lambda): `playwright-core` + `@sparticuz/chromium`,
 *   a Chromium build trimmed to fit lambda size limits.
 * - Local / self-hosted: the full `playwright` package. Set PDF_CHROMIUM_PATH to
 *   point at an existing Chrome/Chromium binary instead of downloading one.
 */

const isServerless =
  !!process.env.AWS_LAMBDA_FUNCTION_VERSION ||
  process.env.VERCEL === '1' ||
  process.env.PDF_RUNTIME === 'serverless';

export async function launchBrowser(): Promise<Browser> {
  if (isServerless) {
    const playwright = await import('playwright-core');
    const chromium = (await import('@sparticuz/chromium')).default;

    return playwright.chromium.launch({
      args: [...chromium.args, '--font-render-hinting=none'],
      executablePath: await chromium.executablePath(),
      headless: true,
    });
  }

  const { chromium } = await import('playwright');
  return chromium.launch({
    headless: true,
    executablePath: process.env.PDF_CHROMIUM_PATH || undefined,
    args: ['--font-render-hinting=none'],
  });
}
