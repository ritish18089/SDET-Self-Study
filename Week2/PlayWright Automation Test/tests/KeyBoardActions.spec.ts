import { test } from '@playwright/test';

test('Keyboard Example', async ({ page }) => {
  await page.goto('https://demoqa.com/text-box');

  await page.locator('#userName').click();

  await page.keyboard.type('Ratish');

  await page.keyboard.press('Tab');

  await page.keyboard.type('ratish@gmail.com');

  await page.keyboard.press('Enter');
  await page.waitForTimeout(5000);
});