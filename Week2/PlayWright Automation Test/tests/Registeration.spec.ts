import { test } from '@playwright/test';

test('Registration Form', async ({ page }) => {

  await page.goto('https://demoqa.com/automation-practice-form');

  await page.locator('#firstName').fill('Ratish');

  await page.locator('#lastName').fill('Kannur');

  await page.locator('#userEmail').fill('ratish@gmail.com');

  await page.locator('label[for="gender-radio-1"]').click();

  await page.locator('#userNumber').fill('9876543210');

  await page.locator('label[for="hobbies-checkbox-1"]').click();

  await page.locator('#uploadPicture')
      .setInputFiles('files/sample.jpg');

  await page.locator('#submit').click();
  await page.waitForTimeout(30000);
});