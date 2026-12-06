import express from "express"
import jwt from 'jsonwebtoken'
const app=express()
app.use(express.json())
app.get('/api/get',(req,res)=>{
    res.json({
        message:"message is sending successfully"
    })
})

app.post('/api/auth/post',(req,res)=>{
    const {name,email,password}=req.body;


const token=jwt.sign({
    name,
    email,
},process.env.JWT_SECRET)

return res.status(201).json({
    token
})
})

export default app