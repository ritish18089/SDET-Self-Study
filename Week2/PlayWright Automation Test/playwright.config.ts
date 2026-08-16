import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  // Run tests in parallel
  fullyParallel: true,

  // Fail if test.only is committed
  forbidOnly: !!process.env.CI,

  // Retry failed tests on CI
  retries: process.env.CI ? 2 : 0,

  // Workers
  workers: process.env.CI ? 1 : undefined,

  // HTML Report
  reporter: 'html',

  // Shared settings
  use: {
    // Uncomment if using a local application
    // baseURL: 'http://localhost:3000',

    // Opens browser in headed mode
    headless: false,

    // Record video for every test
    video: 'on',

    // Capture screenshot if test fails
    screenshot: 'only-on-failure',

    // Collect trace on first retry
    trace: 'on-first-retry',

    // Ignore HTTPS errors
    ignoreHTTPSErrors: true,

    // Browser viewport
    viewport: {
      width: 1280,
      height: 720,
    },

    // Timeout for actions
    actionTimeout: 10000,

    // Navigation timeout
    navigationTimeout: 30000,
  },

  // Browsers
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },

    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
      },
    },

    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari'],
      },
    },

    // Uncomment to run on mobile

    // {
    //   name: 'Mobile Chrome',
    //   use: {
    //     ...devices['Pixel 5'],
    //   },
    // },

    // {
    //   name: 'Mobile Safari',
    //   use: {
    //     ...devices['iPhone 12'],
    //   },
    // },
  ],

  // Uncomment if testing a local app

  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});