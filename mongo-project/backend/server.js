const express =require("express");
const app= express();
const cors = require("cors");
const dotenv=require("dotenv");
const connectdb = require("./config/database");
const User = require("./models/User");
require('dotenv').config();

app.use(cors({
    origin: ["http://localhost:5173", "http://127.0.0.1:5173"],
  credentials: true
}));

app.get("/",async(req,res)=>{
    try{
        const data = await User.find({});
        res.json(data);
    }catch(err){
        console.log(err.message);
        res.send(err.message);
    }
})

connectdb().then(()=>{
    app.listen(3000,(req,res)=>{
        console.log("Server listening no port 3000 successfully...!");
    })
})
.catch((err)=>{
    console.log(err.message);
});