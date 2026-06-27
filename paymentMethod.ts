//Design an abstract class that implements an interface with abstract methods representing various 
//payment methods and further implement those methods in a concrete class. 

interface Payments{
     cashOnDelivery(): void
     upiPayments(): void
     cardPayments(): void
     internetBanking()  : void
}
abstract class CanaraBank implements Payments
{
      cashOnDelivery(): void
      {
        console.log("Payment method is cashOnDelivery")
      }
      upiPayments(): void
      {
        console.log("Payment method is upiPayments")
      }
      cardPayments(): void
      {
        console.log("Payment method is cardPayments")
      }
      internetBanking()  : void
      {
        console.log("Payment method is internetBanking")
      }
     abstract recordPaymentDetails(): void
     
}

class Amazon extends CanaraBank
{
    recordPaymentDetails(): void
    {
        console.log("PaymentDetails is recorded")
    }

}

//calling functions using object
const az = new Amazon()
az.cashOnDelivery()
az.upiPayments()
az.cardPayments()
az.internetBanking()
az.recordPaymentDetails()