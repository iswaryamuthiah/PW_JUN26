import {test} from "@playwright/test"
import path from "path"

test("upload single file",async({page})=>{

    await page.goto("https://the-internet.herokuapp.com/upload");

    await page.locator('//input[@name="file"]').setInputFiles(path.join(__dirname,"../../Data/image.png"));

    await page.locator("//input[@id='file-submit']").click();

    await page.waitForTimeout(3000);


})

test.only("upload multiplefiles",async({page})=>{

await page.goto("https://the-internet.herokuapp.com/upload");

const fPromise=page.waitForEvent("filechooser");

await page.locator('//div[@id="drag-drop-upload"]').click();

const fUpload=await fPromise;

fUpload.setFiles([path.join(__dirname,"../../Data/image.png"),path.join(__dirname,"../../Data/testleaf.jpeg")]);

await page.waitForTimeout(3000);

})
