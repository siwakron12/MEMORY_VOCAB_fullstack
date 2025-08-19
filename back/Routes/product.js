const express = require("express")
const router = express.Router()

const {auth} = require("../Middlewhere/auth")
const {getWords,addWords,deleteWords,editWords} = require("../Controllers/word")
    
    router.get("/words",auth,getWords)
    router.post("/create",auth,addWords)
    router.delete("/delete/:id",auth,deleteWords)
    router.put("/edit/:id",auth,editWords)


module.exports = router