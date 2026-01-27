const express=require('express')

const userroute= express.Router()


userroute.post("/signup",(req,res)=>{
     try {
        
     } catch (error) {
          res.status(500).send("server error")
     }
})


userroute.post("/change_profiler",(req,res)=>{
     try {
        
     } catch (error) {
          res.status(500).send("server error")
     }
})




export default userroute

