import { test } from '@playwright/test';

test('Take Screenshot', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.screenshot({
        path: 'homepage.png',
        fullPage: true
    });

    await page.waitForTimeout(5000);

});