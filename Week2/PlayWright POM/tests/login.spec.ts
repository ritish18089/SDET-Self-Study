import { test, expect } from '../Fixtures/baseFixture';

import { LoginPage } from '../pages/login';

test("Login",async({page})=>{

const login=new LoginPage(page);

await login.goto();

await login.login(

"standard_user",

"secret_sauce"

);

await expect(page).toHaveURL(/inventory/);
await page.waitForTimeout(7000);

});
