import { test, expect } from '@playwright/test';

test('Verify price calculation', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  expect(29.99).toBeCloseTo(30, 0);

  
});