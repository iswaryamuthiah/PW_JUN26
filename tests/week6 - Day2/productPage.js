var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var ProductPage = /** @class */ (function (_super) {
    __extends(ProductPage, _super);
    function ProductPage() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    ProductPage.prototype.verifyPage = function () {
        console.log("Product Page Verified");
    };
    ProductPage.prototype.searchProduct = function () {
        console.log("Product Search");
    };
    ProductPage.prototype.addToCart = function () {
        console.log("Product has been added to cart");
    };
    return ProductPage;
}(BasePage));
