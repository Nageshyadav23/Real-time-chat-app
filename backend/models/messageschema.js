import mongoose from "mongoose";



const messageschema=mongoose.Schema({
    senderid:{
         type:mongoose.Schema.Types.ObjectId,  
         ref:"User",
         requiied:true      
    },
    reciverid:{
        type:mongoose.Schema.Types.ObjectId,  
        ref:"User",
        requiied:true    
    },
    message:{
        type:String,
        requiied:true,

    },
    conid:{
        type:mongoose.Schema.Types.ObjectId,  
        ref:'conversation',
        default:[]
    }
},{timestamps:true})

const Message=mongoose.model('Message',messageschema)

export default Message;