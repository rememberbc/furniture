const express = require("express");
const mysql = require ("mysql");
const cors = require("cors");

const app = express();
app.use(cors());

app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "crudOperation"
})

app.get("/",(req,res)=>{
    const sql = "SELECT * FROM card";
    db.query(sql,(err, data)=>{
        if(err) return res.json(err);
        return res.json(data);
    })
})

app.post('/create',(req,res)=>{
    const sql = "INSERT INTO card (`name`, `email`,`mobile`, `password`) VALUES(?)";
    const values = [
        req.body.name,
        req.body.email,
        req.body.mobile,
        req.body.password,
    ]
    db.query(sql, [values], (err, data)=>{
        if(err) return res.json(err);
        return res.json("created");
    })
})


app.put('/update/:id',(req,res)=>{
    const sql = "INSERT card set `name` = ?, `email` = ?, `mobile` = ?, `password` = ?";
    const id = req.params.id;
    const values = [
        req.body.name,
        req.body.email,
        req.body.mobile,
        req.body.password,
    ]
    db.query(sql, [...values, id], (err, data)=>{
        if(err) return res.json(err);
        return res.json("updated");
    })
})

app.delete('/delete/:id',(req,res)=>{
    const sql = "DELETE FROM  card WHERE id = ?";
    const id = req.params.id;
    
    db.query(sql, [id], (err, data)=>{
        if(err) return res.json(err);
        return res.json("deleted");
    })
})

app.listen(8081,()=>{
    console.log("connected to backend")
})