import type { Browser } from 'playwright-core';

/**
 * Cross-environment Chromium launcher.
 *
 * - Local / self-hosted (development): uses the full `playwright` package, which
 *   ships a managed Chromium build (`npx playwright install chromium`).
 * - Serverless (Vercel / AWS Lambda): uses `playwright-core` together with
 *   `@sparticuz/chromium`, a Chromium build trimmed to fit inside the lambda
 *   bundle size limits.
 *
 * The environment is detected at runtime so the same codebase works in both
 * places without conditional builds.
 */

const isServerless =
  !!process.env.AWS_LAMBDA_FUNCTION_VERSION ||
  process.env.VERCEL === '1' ||
  process.env.PDF_RUNTIME === 'serverless';

export async function launchBrowser(): Promise<Browser> {
  if (isServerless) {
    // Lazily import so the heavy serverless deps are never pulled in locally.
    const playwright = await import('playwright-core');
    const chromium = (await import('@sparticuz/chromium')).default;

    return playwright.chromium.launch({
      args: [...chromium.args, '--font-render-hinting=none'],
      executablePath: await chromium.executablePath(),
      headless: true,
    });
  }

  // Local development / self-hosted Node server.
  const { chromium } = await import('playwright');
  return chromium.launch({ headless: true });
}
