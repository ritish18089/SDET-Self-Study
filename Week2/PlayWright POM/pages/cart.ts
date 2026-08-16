import { Page,expect } from "@playwright/test";

export class CartPage{

constructor(private page:Page){}

async verifyBackpack(){

await expect(

this.page.locator(".inventory_item_name")

).toHaveText("Sauce Labs Backpack");

}

}