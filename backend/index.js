import express from "express"
import dotenv from "dotenv"
import dbconnect from "./db/dbconnect.js";
import authrouter from "./route/authuser.js";
import messagerouter from "./route/messagerout.js";
import userrouter from "./route/userRout.js"
import cookieParser from "cookie-parser";
import cors from "cors";
import { app,server } from "./Socket/socket.js";


dotenv.config();
app.use(cors({
    origin: 'http://localhost:5173', 
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE', 
    credentials: true 
}));
app.use(express.json())
app.use(cookieParser())

app.use('/api/auth',authrouter)
app.use('/api/messages',messagerouter)
app.use('/api/users',userrouter)

app.get("/",(req,res)=>{
res.send("server is working")
})

const port= process.env.port || 3000;           
server.listen(port,()=>{
    dbconnect();
    console.log(`server is running on port ${port}` );              
})