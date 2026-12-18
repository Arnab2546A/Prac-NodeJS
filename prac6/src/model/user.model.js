import mongoose from 'mongoose'

const userSchema=new mongoose.Schema({
    email:{
        type:String,
        required:true,
        unique:true
    },
    phoneNo:{
        type:String,
        required:true,
        unique:true
    },
    passwordHash:{
        type:String,
        required:true
    }
})

const userModel=mongoose.model('newUsers',userSchema)

export default userModel;