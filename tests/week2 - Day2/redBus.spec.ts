import {chromium,webkit,firefox,test} from "@playwright/test"
test ("Launch Red Bus Application in chrome browsers",async ()=>{

    //Launch the browser (msedge)
    const browser =await chromium.launch({headless:false})
    //open a new page
    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto("https://www.redbus.in/");
    const urlVal=await page.url(); 
    console.log(urlVal);
    const title =await page.title();
    console.log(title);
    await page.waitForTimeout(3000);
}

)

test ("Launch Red Bus Application in Firefox browser ",async ()=>{

    //Launch the browser (msedge)
    const browser =await firefox.launch({headless:false})
    //open a new page
    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto("https://www.redbus.in/");
    const urlVal=await page.url(); 
    console.log(urlVal);
    const title =await page.title();
    console.log("Title is ",title);
    await page.waitForTimeout(3000);
}

)