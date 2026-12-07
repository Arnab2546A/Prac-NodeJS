import jwt from 'jsonwebtoken'
import userModel from '../models/user.model.js'

const getToken=async (req,res,next)=>{
    const token=req.headers.authorization;
    if(!token){
        return res.status(401).send("token not found")
    }
    try{
        const tokenData=jwt.verify(token,process.env.JWT_SECRET);
    
        const user=await userModel.findById(tokenData.id)
    req.user=user;
    next()
    
    }
    catch(err){
        return res.status(401).send(err)
    }
    

}

export {getToken}