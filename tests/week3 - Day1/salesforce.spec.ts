import {test} from "@playwright/test"
test ("Playwright locators",async({page})=>{

    await page.goto("https://login.salesforce.com/?locale=in");
    
    //Locate username and provide value
    await page.locator("#username").fill("dilipkumar.rajendran@testleaf.com");

    //Locate password using css and provide value
    await page.locator(`[name="pw"]`).fill("TestLeaf@2025");

    // Locate button using id and click
    await page.locator("#Login").click();

    await page.locator(`a[title="Home"]`).click();

    await page.setDefaultTimeout(6000);


}

)