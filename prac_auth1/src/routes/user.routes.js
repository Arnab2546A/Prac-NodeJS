import express from 'express'
import {createUserController,getUserController,getSpecificUserController} from '../controllers/user.controllers.js'
import {getToken} from '../middleware/user.middleware.js'
const route=express.Router()

route.post('/register',createUserController);
route.get('/users',getUserController)
route.get('/user',getToken,getSpecificUserController)

export default route;