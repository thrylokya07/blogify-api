const express=require("express");
const app=express();
const userroute = require("./routes/userroute")


app.use("/user",userroute)



const port =3000
app.listen(port,()=>{
    console.log("app is running")
})