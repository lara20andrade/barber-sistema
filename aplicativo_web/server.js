const express = require('express')
const router = require('./mvc/routes/config')
class Server
{
    app
    port

    constructor(port)
    {
       this.app = express()
       this.app = port
       this.app.use(router)
       this.app.set("view engine", "ejs")
       this.app
    }

listen()
{
    this.app.listen(this.port, () => {
        console.log("Servidor Online...")
    })
}


}
module.exports = new Server(3000)