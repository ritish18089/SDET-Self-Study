import { Page, expect } from '@playwright/test';

export class InventoryPage{

    constructor(private page:Page){}

    async addBackpack(){

        await this.page.locator("#add-to-cart-sauce-labs-backpack").click();
    }

    async openCart(){

        await this.page.locator(".shopping_cart_link").click();
    }

    async verifyItem(){

        await expect(this.page.locator(".inventory_item_name")).toHaveText("Sauce Labs Backpack");
    }
}