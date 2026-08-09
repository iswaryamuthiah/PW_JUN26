//declare type alias method

type paymentChannel="UPI"|"CreditCard"|"PayPal"

function makePayment(paymentMethod:paymentChannel)
{
if(paymentMethod==="UPI")
{
    console.log("Payment channel is selected as",paymentMethod);

}
else if(paymentMethod==="CreditCard")
{
    console.log("Payment Channel is ",paymentMethod);
}
else
{
    console.log("Payment method is ", paymentMethod);
}
}
makePayment("UPI");


