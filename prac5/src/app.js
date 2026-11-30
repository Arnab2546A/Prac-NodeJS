const express=require('express')
const app=express()
route=require('./routes/files.routes')

app.use('/',route)

module.exports=app;