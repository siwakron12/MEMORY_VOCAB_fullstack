 const db = require("../config/db")
 const bcrypt = require('bcrypt');
 const jwt = require("jsonwebtoken");
 exports.reg = async(req,res)=>{
    try {
        let {user,email,password} = req.body
        let check = "SELECT * FROM reg WHERE email = ?"
            db.query(check,[email], async(err,data)=>{
                if(err){
                    console.log(err)
                }
               if(data.length > 0){
                console.log("email not valid from reg")
                res.status(400).json({massage:"email not valid from reg"})
                return
               }

               let query = 'INSERT INTO reg (user, email, password) VALUES (?, ?, ?)'
              
               const hashedPassword = await bcrypt.hash(password, 10);

               db.query(query,[user,email,hashedPassword],(err,data)=>{
                       if(err){
                           console.log(err)
                       }
                      res.json({massage:"successfully to reg"})
                   
         
                   })

            }
        )
  
  
  
        } catch (error) {
         console.log("fromCatch"+err)
    }
}

exports.login = async(req,res)=>{
    try {
        let {user,email,password} = req.body 
        let get = "SELECT * FROM reg WHERE email = ?"
        db.query(get,[email],async(err,data)=>{
            if(err){
                console.log(err)
                return
            }
            if(data.length < 1){
                res.status(400).json({massage:"No data"})
                return
            }
            const match = await bcrypt.compare(password, data[0].password);
            if(match){
                
                let payload = {
                    userId : data[0].id,
                    user : data[0].user,
                    email : email,
                    role : data[0].role
                }
                  jwt.sign(payload, "jwtsecret", { expiresIn: '1h' }, (err, token) => {
                        if(err){
                            console.log(err)
                            res.status(500)
                        }
                        res.json(
                            {massage:"login successfully",
                                token:token,
                                data : {
                                    payload
                                }
                            }
                        )
                  })
            }else{
                 res.status(400).json({massage:"password invalid"})

            }
        })
    } catch (error) {
        console.log(error)
    }
   

}

exports.checkAlway = async(req,res)=>{
    try {
        let data = req.user
        res.json(data)
    } catch (error) {
        console.log(error)
    }
}