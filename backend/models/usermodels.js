import mongoose from "mongoose";

const userschema=mongoose.Schema({
    fullname:{
        type:String,
        required:true
    },
    username:{
        type:String,
        required:true,
        unique:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    gender:{
        type:String,
        required:true,
        enum:["male","female"]
    },
    password:{
        type:String,
        required:true,
        minlenght:6
    },
    profilepic:{
        type:String,
        required:true,
        default:" "
    }

    
},{Timestamp:true});

const User=mongoose.model("User",userschema)
export default User;