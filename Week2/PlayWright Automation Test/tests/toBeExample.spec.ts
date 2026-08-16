import { test, expect } from '@playwright/test';

test('Verify page title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  const title = await page.title();

  expect(title).toBe('Fast and reliable end-to-end testing for modern web apps | Playwright');

  await page.waitForTimeout(5000);
});