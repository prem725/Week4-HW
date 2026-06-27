//Create an interface DatabseConnection with the following abstract methods:  
// - connect()  - disconnect()  - executeUpdate()  
// 
  interface DatabaseConnection
{
     connect():void
     disconnect():void
     executeUpdate():void
}

class PlaywrightConnection1 implements DatabaseConnection{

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
const pw1 = new PlaywrightConnection1()
pw1.connect()
pw1.disconnect()
pw1.executeUpdate()