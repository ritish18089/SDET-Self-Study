import { test, expect } from '@playwright/test';

test("Invalid Login",async({page})=>{

await page.goto("https://www.saucedemo.com/");

await page.fill("#user-name","wronguser");

await page.fill("#password","wrongpassword");

await page.click("#login-button");

await expect(page.locator("h3")).toContainText("Username and password do not match");
await page.waitForTimeout(5000);

});