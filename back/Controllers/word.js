const db = require("../config/db")
exports.getWords = async(req,res)=>{
    try {
        let id = req.user.userId
        let query = "SELECT * FROM word WHERE userid = ?"
        db.query(query,[id],(err,data)=>{
            if(err){
                console.log(err)
            }
            res.json(data)
        })
         
    } catch (error) {
        console.log(error)
    }
}
exports.addWords = async(req,res)=>{
try {
    let id = req.user.userId
    let {eng,thai} = req.body
    let sql = "INSERT INTO word (userid, eng, thai) VALUES (?, ?, ?)"
    db.query(sql,[id,eng,thai],(err,data)=>{
        if(err){
            console.log(err)
        }
        res.json({massage:"success to post"})
    })

} catch (error) {
     console.log(error)
}
}
exports.deleteWords = async(req,res)=>{
    try {
        let id = req.params.id;
        let sql = "DELETE FROM word WHERE id = ?;"
        db.query(sql,[id],(err,data)=>{
            if(err){
                console.log(err)
            }
            res.json({massage:"delete success"})
        })
    } catch (error) {
        console.log(error)
    }
}
exports.editWords = async(req,res)=>{
    try {
        let id = req.params.id;
        let {eng,thai} = req.body
        let sql = "UPDATE word SET eng = ?, thai = ? WHERE id = ?"
        db.query(sql,[eng,thai,id],(err,data)=>{
            if(err){
                console.log(err)
            }
            res.json({massage:"update success"})
        })
    } catch (error) {
        console.log(error)
    }
}