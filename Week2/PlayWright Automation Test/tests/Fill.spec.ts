import { test, expect } from '@playwright/test';

test('Fill Textbox', async ({ page }) => {
  await page.goto('https://demoqa.com/text-box');

  await page.locator('#userName').fill('Ratish');
  await page.locator('#userEmail').fill('ratish@gmail.com');
  await page.waitForTimeout(5000);
});