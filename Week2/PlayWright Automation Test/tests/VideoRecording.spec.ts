import { test } from '@playwright/test';

test('Video Recording', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.waitForTimeout(5000);

});