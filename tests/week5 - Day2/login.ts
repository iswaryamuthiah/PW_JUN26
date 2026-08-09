

/* Actionables : ==> methods
1. Loading url
2. Enter Credential
3. Click Login */

import { Page } from "@playwright/test";

export class Login
{

    page: Page; // it is a property of the class

    constructor(LoginPg:Page)
    {
        this.page=LoginPg;

    }

    async loadURL(url:string)
    {
        console.log("Load Login page");
        await this.page.goto(url);
        await this.page.waitForTimeout(3000)

    }

    async enterCredentials(uname:string,pwd:string)
    {
        console.log("Enter credentials")
        await this.page.locator("#username").fill(uname);
        await this.page.locator("#password").fill(pwd);
    }
    async clickLogin()
    {
        console.log("Click Login button")
        await this.page.locator(".decorativeSubmit").click();
    }



}