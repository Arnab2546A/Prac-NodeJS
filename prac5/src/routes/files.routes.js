const express=require('express')
const route=express.Router()
const getFile=require('../controllers/files.controllers')
const upload=require('../config/multer')


route.post('/',upload.single("image"),getFile)


module.exports=route