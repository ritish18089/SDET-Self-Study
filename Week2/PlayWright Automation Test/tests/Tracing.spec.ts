import { test } from '@playwright/test';

test('Tracing Example', async ({ browser }) => {

    const context = await browser.newContext();

    await context.tracing.start({
        screenshots: true,
        snapshots: true
    });

    const page = await context.newPage();

    await page.goto('https://www.saucedemo.com/');

    await page.waitForTimeout(3000);

    await context.tracing.stop({
        path: 'trace.zip'
    });

});