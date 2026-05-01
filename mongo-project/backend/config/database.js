const mongoose=require("mongoose");

const connectdb=async(req,res)=>{
    try{
        await mongoose.connect(process.env.DB_URL);
        console.log("Database connected successfully.....!");
    }catch(err){
        console.log(err);
        res.send(err);
    }
};

module.exports =connectdb;