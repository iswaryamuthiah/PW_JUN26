import { BasePage } from "./BasePage";
import { PageRules } from "./PageRules";

class LoginPage extends BasePage implements PageRules
{
    verifyPage(): void {
     
    console.log("Login Page Verified");

    }

    enterUserName()
    {
        console.log("Username Entered");
    }
    
    enterPassword()
    {
        console.log("Password Entered");

    }

    clickLogin()
    {
        console.log("Login Successful");
    }

    
}

const obj=new LoginPage();
obj.waitForPageLoad();
obj.verifyPage();
obj.enterUserName();
obj.enterPassword();
obj.clickLogin();
