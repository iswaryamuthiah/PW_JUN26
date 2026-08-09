import {webkit,test} from "playwright/test"
test ("launch safari browser",async()=>{

    const browser=await webkit.launch({headless:false});
    const context=await browser.newContext();
   const page=await context.newPage();
   await page.goto("https://login.salesforce.com/?locale=in");


})