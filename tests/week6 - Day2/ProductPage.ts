import { BasePage } from "./BasePage";
import { PageRules } from "./PageRules";

class ProductPage extends BasePage implements PageRules
{
    verifyPage(): void {
        
        console.log("Product Page Verified");
    }

    searchProduct() 
    {
        console.log("Product Search");
    }
    addToCart()
    {
        console.log("Product has been added to cart");
    } 
}

