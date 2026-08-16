import { test, expect } from '@playwright/test';

test('getByAltText Example', async ({ page }) => {
  await page.setContent(`
    <img src="https://playwright.dev/img/playwright-logo.svg"
         alt="Playwright Logo">
  `);

  await expect(page.getByAltText('Playwright Logo')).toBeVisible();

  await page.getByAltText('Playwright Logo').click();

  await page.waitForTimeout(5000);
});