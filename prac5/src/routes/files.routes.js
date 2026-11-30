const express=require('express')
const route=express.Router()
const getFile=require('../controllers/files.controllers')

route.get('/',getFile)

module.exports=getFile