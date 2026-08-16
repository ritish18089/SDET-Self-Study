import { test, expect } from '@playwright/test';

test('Checkbox is checked', async ({ page }) => {
  await page.goto('https://letcode.in/radio');

  const checkbox = page.locator('#one');

  await checkbox.check();

  await expect(checkbox).toBeChecked();

  await page.waitForTimeout(5000);
});