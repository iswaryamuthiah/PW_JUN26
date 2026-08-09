import {test} from "@playwright/test"

test("Window Handles",async({page,context})=>{

    await page.goto("https://www.flipkart.com/")

    const searchBox=await page.getByPlaceholder("Search for Products, Brands and More",{exact:true}).first();

    await searchBox.fill("Phone");

    await searchBox.press("Enter");

       //Concurrent window handling approach

    const [childPage] = await Promise.all([context.waitForEvent("page"),page.getByText("Kechaoda K115", { exact: true }).first().click()]);


    console.log(await childPage.title());

    console.log(await childPage.locator("//h1[text()='Kechaoda K115 (Pink)']").innerText());

    console.log(await page.title());

    await page.bringToFront();
    
                








}
)