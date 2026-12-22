import express from 'express'
import {registerController} from '../controller/user.controller.js'
import {validateUser} from '../validators/user.validator.js'
const route=express.Router()

route.post('/register',validateUser,registerController)

export default route
