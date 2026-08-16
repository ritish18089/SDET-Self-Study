import { test, expect } from '@playwright/test';

test('getByTestId Example', async ({ page }) => {
  await page.setContent(`
    <input data-testid="username-input" value="Ratish">
  `);

  await expect(page.getByTestId('username-input')).toBeVisible();

  await expect(page.getByTestId('username-input')).toHaveValue('Ratish');

  await page.waitForTimeout(5000);
});