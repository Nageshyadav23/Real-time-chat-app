import mongoose from "mongoose";
import conversation from "../models/conversationModel.js"
import Message from "../models/messageschema.js"
import { getReciverSocketId, io } from "../Socket/socket.js";





export const sendmessage=async(req,res)=>{
    try {
        const {message}=req.body;
        const {id:reciverid}=req.params;
        const senderid = req.user._conditions._id
// console.log(message,reciverid,senderid);



        let chats =await conversation.findOne({
    
        participants:{$all:[senderid , reciverid]}
        })
       
        if(!chats){
            chats=await conversation.create({
                participants:[senderid , reciverid]
        })}
        // console.log(chats);
        const newMessages=new Message({
            senderid,
            reciverid,
            message,
            conid:chats._id
        })
        console.log(newMessages);
    
        
        if(newMessages){
            chats.messages.push(newMessages._id)
            
            
        }
        await Promise.all([chats.save(),newMessages.save()]);
        res.status(201).send(newMessages)

        //socket.io function
        const reciverSocketId = getReciverSocketId(reciverid);
        if(reciverSocketId){
            io.to(reciverSocketId).emit("newMessage",newMessages)
        }
       
    } 
    catch (error) {
        res.status(500).send({
            success:false,
            message:error
        })
        
    }
}

export const getmessages=async(req,res)=>{
    try {
        const {id:reciverid}=req.params;
        const senderid =req.user._conditions._id;

        const chats=await conversation.findOne({
            participants:{$all:[senderid,reciverid]}
        }).populate("messages")

        if(!chats) return res.status(500).send([]);
        const message=chats.messages;
        res.status(200).send(message)
        
    } catch (error) {
        res.status(500).send({
            success:false,
            message:error
    })
}}