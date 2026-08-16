import { test } from '@playwright/test';

test('File Upload', async ({ page }) => {
  await page.goto('https://demoqa.com/upload-download');

  await page.locator('#uploadFile')
      .setInputFiles('files/Top_100_Java_OOPs_Theory.html.pdf');
      await page.waitForTimeout(12000);
});