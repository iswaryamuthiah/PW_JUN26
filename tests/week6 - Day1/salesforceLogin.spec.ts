import {test} from "@playwright/test"
import salesforce from "../../Data/salesforce.json"

for(let i=0;i<salesforce.length;i++)
{

test(`Learn Data Parameterization ${salesforce[i].TestCase}`,async({page})=>{

    await page.goto("https://login.salesforce.com/?locale=in");

    await page.locator("#username").fill(salesforce[i].username);

     await page.locator(`[name="pw"]`).fill(salesforce[i].password);

    // Locate button using id and click
    await page.locator("#Login").click();

    //await page.locator(`a[title="Home"]`).click();

    await page.waitForTimeout(3000);


})

}