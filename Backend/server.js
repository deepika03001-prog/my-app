const express = require ("express")
const mysql = require ("mysql")
const cors = require ("cors")
const app = express()
app.use(cors());
app.use(express.json());
const db=mysql.createConnection( {
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'users'
})

app.post ('/Login', (req, res) => {
    const sql = "select * from users where username=? and password=?";
    const values = [
        req.body.username,
        req.body.password
    ]
    db.query(sql,[req.body.username,req.body.password],(err, data)=> {
        if(err) {
            return res.json("error: "+err)
        }
        if (data.length>0)
            return res.json("Success")
        else {
            return res.json("Failed")
        }
})
})

app.get("/users",(req, res)=>{
    const sqlc="select * from users"
    db.query( sql, (err, data)=>{
        if (err) {
            return res.json ("Error:--" +err)
        }
        return res.json(data.success)
    })
})
app.listen(4041,()=>
{
    console.log("Listening.....")
}
)