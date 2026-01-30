import express from "express";
import { getmessages, sendmessage } from "../routecontrollers/messagecontroller.js";
import islogin from "../middleware/islogin.js";

const router=express.Router();

router.post('/send/:id',islogin,sendmessage)
router.get('/:id',islogin,getmessages)




export default router;