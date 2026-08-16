import { test, expect } from '@playwright/test';

test('Click Button', async ({ page }) => {
  await page.goto('https://demoqa.com/buttons');

  await page.locator('button:text("Click Me")').last().click();
  await page.waitForTimeout(5000);
});