import { test, expect } from '@playwright/test';

test('getByTitle Example', async ({ page }) => {
  await page.setContent(`
    <button title="Login Button">Login</button>
  `);

  await expect(page.getByTitle('Login Button')).toBeVisible();

  await page.getByTitle('Login Button').click();

  await page.waitForTimeout(5000);
});