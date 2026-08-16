import { test, expect } from '@playwright/test';

test('CSS Selector Example', async ({ page }) => {
  await page.goto('https://practicetestautomation.com/practice-test-login/');

  // Username
  await page.locator('#username').fill('student');

  // Password
  await page.locator('#password').fill('Password123');

  // Submit button
  await page.locator('#submit').click();

  // Verify successful login
  await expect(page).toHaveURL(/logged-in-successfully/);

  await page.waitForTimeout(5000);
});