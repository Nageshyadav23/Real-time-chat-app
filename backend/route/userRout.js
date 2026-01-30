import express from "express"
import islogin from "../middleware/islogin.js";
import { getcurrentchatters, getuserbysearch } from "../routecontrollers/userroutcontroller.js";

const router=express.Router();
 router.get('/search',islogin,getuserbysearch)

 router.get('/currentchatters',islogin,getcurrentchatters)


export default router;