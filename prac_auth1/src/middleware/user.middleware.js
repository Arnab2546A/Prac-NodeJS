import jwt from 'jsonwebtoken'
import userModel from '../models/user.model.js'

const getToken=async (req,res,next)=>{
    const token=req.headers.authorization;
    if(!token){
        return res.status(401).send("token not found")
    }
    const tokenData=jwt.decode(token);
    try{
        const user=await userModel.findById(tokenData.id)
    if(!user){
        return res.status(401).send("user not found")
    }
    req.user=user;
    next()
    }
    catch(err){
        return res.status(500).send("internal server error")
    }

}

export {getToken}