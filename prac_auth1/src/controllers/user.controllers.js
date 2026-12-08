import userModel from '../models/user.model.js'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'

//function for sign up and creating token
const createUserController=async (req,res)=>{
    const {name,email,password}=req.body;
    
    if(!name||!email||!password){
        return res.status(400).send("all fields are required")
    }

    try{
        const user=await userModel.create({
            name,
            email,
            password:await bcrypt.hash(password, 10)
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


//creating function to get all users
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

//creating function to get users according to token
const getSpecificUserController=async (req,res)=>{
    const user=req.user;
    return res.status(200).json({
        message:"user found successfully",
        user
    })
}

//function for login and creating token
const loginController=async (req,res)=>{
    const {email,password}=req.body;
    try{
        const user=await userModel.findOne({email})
        if(!user) return res.status(400).send("invalid email")
        const isValidPassword=await bcrypt.compare(password,user.password)
        if(!isValidPassword){
            return res.status(401).json({
                message:"invalid email or password"
            })
        }
        const token=jwt.sign({
        id:user._id
    },process.env.JWT_SECRET)

    return res.status(200).json({
            message:"user logged in successfully",
            user,
            token
        })
    }
    catch(err){
        return res.status(500).send("Internal server error")
    }
}

export {createUserController,getUserController,getSpecificUserController,loginController}