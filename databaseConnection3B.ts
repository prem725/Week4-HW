//Design an abstract class that implements an interface with abstract methods for creating and 
//managing database and further implement those methods in a concrete class. 
  
interface DatabaseConnection
{
     connect():void
     disconnect():void
     executeUpdate():void
}

abstract class MySqlConnection implements DatabaseConnection{

    abstract connect():void
    abstract disconnect():void
    abstract executeUpdate():void
    executeQuery():void
     {
        console.log("Playwright is executing an Query")
     }
}

 class PlaywrightConnection2 extends MySqlConnection
 {
    connect():void
     {
        console.log("Playwright is connected")
     }
     disconnect():void
     {
        console.log("Playwright is disconnect")
     }
     executeUpdate():void
     {
        console.log("Playwright is executing an update")
     }
 }
//calling functions using object
const pw2 = new PlaywrightConnection2()
pw2.connect()
pw2.disconnect()
pw2.executeUpdate()
pw2.executeQuery()