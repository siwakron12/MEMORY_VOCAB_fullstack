const express = require("express")
const app = express()
const cors = require("cors")
const {readdirSync} = require("fs")
 




app.use(cors())
app.use(express.json());


app.listen(3000,()=>{
    console.log("start in com 3000...") 
})


readdirSync("./Routes").map((route)=>{
   app.use("/api",require(`./Routes/${route}`))
})

