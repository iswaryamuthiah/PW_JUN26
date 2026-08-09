import {expect, test} from "@playwright/test"

test("Handling alert and frames",async({page})=>{

 await page.goto("https://www.w3schools.com/js/tryit.asp?filename=tryjs_confirm")
 
 //Identify and navigate to iFrame
 
  const frameAvailable=await page.frameLocator(`//iframe[@id="iframeResult"]`);

 //Access tryit button available inside the frame
 await frameAvailable.locator(`//button[text()="Try it"]`).click();


 page.on("dialog",async(alert)=>{

  console.log(alert.type());

 
    const messageRetrieved=alert.message();
    alert.accept();
    
  
 

  const actualText=await frameAvailable.locator(`//p[@id="demo"]`).textContent();

   expect(actualText).toEqual('You pressed OK!');

   expect(actualText).toEqual(messageRetrieved);

 }
)

})