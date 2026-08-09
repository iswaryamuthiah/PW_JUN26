import {test} from "@playwright/test"
import {Login} from "./login";

test("Login functionality using POM",async({page}) =>{

    const obj=new Login(page);

    obj.loadURL("https://leaftaps.com/opentaps/control/main");
    obj.enterCredentials("democsr2","crmsfa");
    obj.clickLogin();

})