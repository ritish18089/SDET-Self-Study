import { test } from '@playwright/test';

test('Hover Example', async ({ page }) => {
  await page.goto('https://demoqa.com/menu');

  await page.locator('text=Main Item 2').hover();
  await page.waitForTimeout(5000);
});