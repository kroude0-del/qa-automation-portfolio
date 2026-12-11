import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
const BASE_URL = process.env.BASE_URL || 'https://practicesoftwaretesting.com';
const IS_TODOMVC = BASE_URL.includes('demo.playwright.dev');

export default defineConfig({
  testDir: './tests',
  /* TodoMVC practice tests use paths relative to demo.playwright.dev.
     They run only when BASE_URL points there, e.g. BASE_URL=https://demo.playwright.dev */
  testIgnore: IS_TODOMVC ? ['main/**', 'seed.spec.ts'] : ['add-todo/**'],
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. Override with BASE_URL. */
    baseURL: BASE_URL,
    /* Fail fast when an element is missing instead of waiting for the 30s test timeout.
       Assertions keep the default 5s (expect.timeout). */
    actionTimeout: 10_000,
    navigationTimeout: 15_000,

    /* Toolshop marks elements with data-test; the TodoMVC demo uses data-testid */
    testIdAttribute: IS_TODOMVC ? 'data-testid' : 'data-test',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
  },

  /* PC / MO projects. TC result columns PC and MO map to these. */
  projects: [
    {
      name: 'PC',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 720 } },
    },
    {
      /* iPhone 12: WebKit, 390px wide, mobile viewport with touch */
      name: 'MO',
      use: { ...devices['iPhone 12'] },
    },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
