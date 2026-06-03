const express= require("express")
const app = express();
const mongoose=require("mongoose")
const userRoutes=require("./Routes")
const cors=require("cors")
app.use(cors())
app.use(express.json());
app.use("/api/users",userRoutes)


mongoose.connect("mongodb+srv://Abhirajd4:HQwna2DHMKnki3oO@cluster0.5pvkr.mongodb.net/basketballApp-app?retryWrites=true&w=majority&appName=Cluster0")
.then(() =>{
console.log("mongoose connected")
})
.catch((err)=>{
    console.log(err)
})

 
app.listen(8000,()=>{
    console.log("Server started running")
})

