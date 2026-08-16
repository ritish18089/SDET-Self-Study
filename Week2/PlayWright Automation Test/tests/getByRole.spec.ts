import { test } from '@playwright/test';

test('getByRole Example', async ({ page }) => {
  await page.goto('https://practicetestautomation.com/practice-test-login/');

  await page.getByRole('button', { name: 'Submit' }).click();
});