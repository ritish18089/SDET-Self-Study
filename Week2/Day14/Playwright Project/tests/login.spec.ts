import { test } from '@playwright/test';
import { LoginPage } from '../Pages/Login';
import { InventoryPage } from '../Pages/Inventory';
import { MenuPage } from '../Pages/Logout';

test("Complete Shopping Flow", async ({page})=>{

const login=new LoginPage(page);

const inventory=new InventoryPage(page);

const menu=new MenuPage(page);

await login.login("standard_user","secret_sauce");

await inventory.addBackpack();

await inventory.openCart();

await inventory.verifyItem();

await menu.logout();
await page.waitForTimeout(5000);

});