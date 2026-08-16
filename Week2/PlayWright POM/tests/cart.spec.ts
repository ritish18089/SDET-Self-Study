import { test } from "@playwright/test";

import { LoginPage } from "../pages/login";

import { InventoryPage } from "../pages/Inventory";

import { CartPage } from "../pages/cart";

test("Buy Backpack",async({page})=>{

const login=new LoginPage(page);

const inventory=new InventoryPage(page);

const cart=new CartPage(page);

await login.goto();

await login.login(

"standard_user",

"secret_sauce"

);

await inventory.addBackpack();

await inventory.openCart();

await cart.verifyBackpack();
await page.waitForTimeout(7000);

});