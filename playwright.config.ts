import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  fullyParallel: true,
  forbidOnly: !!process.env.CI,

  retries: process.env.CI ? 2 : 0,
  workers: 1,

  reporter: [
    [
      'html',
      {
        open: process.env.CI ? 'never' : 'always',
      },
    ],
  ],

  use: {
    ...devices['Desktop Chrome'],
    headless: !!process.env.CI,
    trace: 'on-first-retry',
  },

  projects: [
    {
      name: 'chromium',
    },
  ],
});