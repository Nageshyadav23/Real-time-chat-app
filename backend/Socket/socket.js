import { Server } from "socket.io";
import http from "http"
import express from "express"

const app = express();

const server = http.createServer(app)
const io = new Server(server,{
       cors:{
        origin: 'http://localhost:5173', 
        methods: 'GET,HEAD,PUT,PATCH,POST,DELETE', 
        credentials: true 
       }

})

export const getReciverSocketId = (reciverid)=>{
    return userSocketmap[reciverid]
};

const userSocketmap ={}; //{userid,socketid}

io.on('connection',(socket)=>{
    const userid = socket.handshake.query.userid;

    if(userid !== "undefine") userSocketmap[userid] =socket.id;
    io.emit("getOnlineUsers",Object.keys(userSocketmap))

    socket.on('disconnect',()=>{
        delete userSocketmap[userid];
        io.emit("getOnlineUsers",Object.keys(userSocketmap))
    });
});

export {app,io,server}

