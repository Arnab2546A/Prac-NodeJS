import userModel from '../models/user.model.js'
import jwt from 'jsonwebtoken'


const createUserController=async (req,res)=>{
    const {name,email,password}=req.body;
    
    if(!name||!email||!password){
        return res.status(400).send("all fields are required")
    }

    try{
        const user=await userModel.create({
            name,
            email,
            password,
        })

        const token=jwt.sign({
        id:user._id
    },process.env.JWT_SECRET)
    
    return res.status(201).json({
        user,
        token
    })
    }
    catch(err){
        return res.status(500).send(err)
    }
}

const getUserController=async (req,res)=>{
    try{
        const users=await userModel.find();
        if(users.length==0)return res.status(200).send("no user found")
        return res.status(200).json({
        users
    })
    }
    catch(err){
        return res.status(500).send(err)
    }
}

const getSpecificUserController=async (req,res)=>{
    const token=req.headers.authorization;
    if(!token){
        return res.status(400).send("no token sent from client")
    }
    const data=jwt.decode(token)
    try{
        const user=await userModel.findById(data.id)
        if(!user){
            return res.status(400).send("no user with this token exists")
        }
        res.status(200).json({
            message:"user is found",
            user
        })
    }
    catch(err){
        res.status(500).send(err)
    }
}

export {createUserController,getUserController,getSpecificUserController}