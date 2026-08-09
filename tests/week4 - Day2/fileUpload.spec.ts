

import {test} from "@playwright/test"

import path from "path"

test("Upload Files",async({page})=>{

await page.goto("https://leafground.com/file.xhtml;jsessionid=node0qmdifo8brour1457q9ij2a2it14242458.node0");


await page.locator('[type="file"]').nth(1).setInputFiles(path.join(__dirname,"../../Data/WhatsApp Image 2026-06-29 at 19.25.15.jpeg"));

await page.waitForTimeout(3000)


}
)