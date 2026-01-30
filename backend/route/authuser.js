import express from "express"
import {  userlogin, userlogout, userRegister } from "../routecontrollers/userroute.js";

const router=express.Router();

router.post('/register',userRegister);
router.post('/login',userlogin)
router.post('/logout',userlogout)


export default router