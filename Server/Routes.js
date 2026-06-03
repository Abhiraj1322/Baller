const express=require("express")
const router= express.Router()
const User= require("./Models/userSchema")
const bcrypt= require('bcryptjs')
const jwt=require("jsonwebtoken")

router.get("/",(req,res)=>{
res.send("Backend running");
})

router.post("/register",async(req,res)=>{
    try{
        const{name,email,password}=req.body
   
      const hashpassword=await bcrypt.hash(password,10)

           const newUser=new User({
            name,
            email,
            password:hashpassword,
        })
         newUser.save();
res.status(201).json({messsage:"user created"})
    }
    catch(error){
        res.status(500).json({
        message:"server error",
        error:error.message
         })
         
      }


    })

router.post("/login", async(req,res)=>{
    try{
 const {email,password}= req.body
 const user =await User.findOne({email})
 if(!user){
    return res.status(404).json({
        message:"user not found"
    })
 }
 const ismatch=await bcrypt.compare(
    password,
    user.password
 )

 if(!ismatch){
    return res.status(400).json({
        message:"invalid password"
    })
 }
 res.status(200).json({
    message:"Login Successful"
 })
    }
    catch(eror){
res.status(500).json({
    message:"Server error"
})
    }
})

router.get("/slots",async(req,res)=>{
    try{
const slots=[  { id: 1, time: "6 PM", players: 10 },
    { id: 2, time: "7 PM", players: 5 }]
    res.json(slots)

    }
catch(eror){

}
})


module.exports=router;