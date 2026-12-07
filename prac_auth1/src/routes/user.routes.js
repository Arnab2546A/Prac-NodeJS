import express from 'express'
import {createUserController,getUserController,getSpecificUserController} from '../controllers/user.controllers.js'
const route=express.Router()

route.post('/register',createUserController);
route.get('/users',getUserController)
route.get('/user',getSpecificUserController)

export default route;