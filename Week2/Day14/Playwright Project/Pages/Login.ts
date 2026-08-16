import { Page } from '@playwright/test';

export class LoginPage {
    constructor(private page: Page){}

    async login(username:string,password:string){

        await this.page.goto("https://www.saucedemo.com/");

        await this.page.locator("#user-name").fill("standard_user");

        await this.page.locator("#password").fill("secret_sauce");

        await this.page.locator("#login-button").click();
    }
}