import { test } from '@playwright/test';

test('Dropdown Example', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dropdown');

  await page.locator('#dropdown').selectOption('1');
  await page.waitForTimeout(5000);
});