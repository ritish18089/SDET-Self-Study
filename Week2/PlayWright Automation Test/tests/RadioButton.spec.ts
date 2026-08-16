import { test } from '@playwright/test';

test('Radio Button', async ({ page }) => {
  await page.goto('https://demoqa.com/radio-button');

  await page.locator('label[for="yesRadio"]').click();
  await page.waitForTimeout(5000);
});