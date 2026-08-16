import { test } from "@playwright/test";

test("Placeholder Example", async ({ page }) => {
  await page.goto("https://demoqa.com/text-box");

  await page
    .getByPlaceholder("Full Name")
    .fill("Ratish");

  await page.waitForTimeout(5000);
});