const express = require("express")
const router = express.Router()
 const {reg,login,checkAlway} = require("../Controllers/auth")
 const {auth} = require("../Middlewhere/auth")
 router.post("/reg",reg)
 
 router.post("/login",login)
 
 router.get("/check",auth,checkAlway)


 module.exports = router; 