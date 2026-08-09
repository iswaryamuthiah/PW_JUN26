import {chromium,test} from "@playwright/test"
test("launch a browser",async()=>{

const browser=await chromium.launch()
const context=await browser.newContext()
const page=await context.newPage()

await page.goto("https://login.salesforce.com/?locale=in");

})