const express=require("express")

const app=express();

app.use("/",(req,res)=>{
    res.send("we succeded!!! yeee");
})

app.listen(3000,(req,res)=>{
    console.log("server running on port 3000....")
})