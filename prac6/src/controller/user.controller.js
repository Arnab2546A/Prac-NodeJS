import userModel from '../model/user.model.js'
import bcrypt from 'bcryptjs'
const registerController=async (req,res)=>{
    const {email,phoneNo,password}=req.body;
    try{
        const findEmail=await userModel.findOne({email})
        if(!findEmail){
        return res.status(400).send("User already exists")
        }
        const user=await userModel.create({
            email,
            phoneNo,
            passwordHash:await bcrypt.hash(password,10)
        })
        return res.status(200).json({
            message:"user created successfully",
            user
        })
    }
    catch(err){
        return res.status(500).send("Internal server error")
    }
    
}
export {registerController}