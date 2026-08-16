import { test, expect } from '@playwright/test';

test('XPath Example', async ({ page }) => {
  await page.goto('https://practicetestautomation.com/practice-test-login/');

  // Username
  await page.locator('//input[@id="username"]').fill('student');

  // Password
  await page.locator('//input[@id="password"]').fill('Password123');

  // Submit button
  await page.locator('//button[@id="submit"]').click();

  // Verify successful login
  await expect(page).toHaveURL(/logged-in-successfully/);

  await page.waitForTimeout(5000);
});