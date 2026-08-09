//declare type alias method
function makePayment(paymentMethod) {
    if (paymentMethod === "UPI") {
        console.log("Payment channel is selected as", paymentMethod);
    }
    else if (paymentMethod === "CreditCard") {
        console.log("Payment Channel is ", paymentMethod);
    }
    else {
        console.log("Payment method is ", paymentMethod);
    }
}
makePayment("UPI");
