import { test, expect } from '@playwright/test';

test('Check element exists in DOM', async ({ page }) => {
  await page.goto('https://letcode.in/elements');

  const heading = page.locator('h1');

  await expect(heading).toBeAttached();
  await page.waitForTimeout(5000);
});