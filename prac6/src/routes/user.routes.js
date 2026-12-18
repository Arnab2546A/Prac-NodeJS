import express from 'express'
import {registerController} from '../controller/user.controller.js'
const route=express.Route()

route.post('/register',registerController)

export default route
