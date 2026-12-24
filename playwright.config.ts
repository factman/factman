import { defineConfig, devices } from '@playwright/test';
import { resolve } from 'node:path';

import { decidedConsentState } from './e2e/fixtures/consent';

const PORT = 4300;
const baseURL = process.env['E2E_BASE_URL'] ?? `http://localhost:${PORT}`;

/**
 * Which build is in dist (ETE-236). `pnpm e2e` runs every spec in five browsers against the preview
 * build, which ships Storybook. `pnpm e2e:production` runs only `*.production.spec.ts` against the
 * production build, which must not. `reports` (the preview deploy job, ETE-237) runs only
 * `*.reports.spec.ts`, once the coverage and Playwright reports are in the preview build.
 */
const variant = process.env['E2E_VARIANT'] ?? 'preview';
const PRODUCTION_SPECS = /\.production\.spec\.ts$/;
const REPORTS_SPECS = /\.reports\.spec\.ts$/;

const browsers = [
  { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
  { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  { name: 'pixel', use: { ...devices['Pixel 7'] } },
  { name: 'iphone', use: { ...devices['iPhone 15'] } },
].map((project) => ({ ...project, testIgnore: [PRODUCTION_SPECS, REPORTS_SPECS] }));

/**
 * E2E runs against the prerendered static build (dist/factman/browser),
 * the same files Vercel serves. Set E2E_BASE_URL to test a deployed preview instead.
 */
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env['CI'],
  retries: process.env['CI'] ? 2 : 0,
  workers: process.env['CI'] ? 2 : undefined,
  // CI writes one blob per run (preview, production); pnpm e2e:report merges them into the HTML
  // report deployed at /playwright on previews (ETE-237).
  reporter: process.env['CI']
    ? [['github'], ['blob', { outputFile: `blob-report/${variant}.zip` }]]
    : 'list',
  use: {
    baseURL,
    // Evidence for failures only, so the report stays small.
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    // Every spec starts with a stored consent decision, so the banner does not cover the page;
    // e2e/consent.spec.ts clears it (ETE-119).
    storageState: decidedConsentState(baseURL),
  },
  projects:
    variant === 'production'
      ? [{ name: 'production', testMatch: PRODUCTION_SPECS, use: { ...devices['Desktop Chrome'] } }]
      : variant === 'reports'
        ? [{ name: 'reports', testMatch: REPORTS_SPECS, use: { ...devices['Desktop Chrome'] } }]
        : browsers,
  webServer: process.env['E2E_BASE_URL']
    ? undefined
    : {
        // e2e/serve.json: serve's clean-URL redirect (iframe.html -> iframe) drops the query string,
        // which Storybook 11's preview reads the story from. Vercel's 308 keeps it.
        command: `pnpm exec serve dist/factman/browser --listen ${PORT} --no-clipboard --config ${resolve('e2e/serve.json')}`,
        url: baseURL,
        reuseExistingServer: !process.env['CI'],
      },
});
