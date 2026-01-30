import mongoose from "mongoose";

const dbconnect=async()=>{
    try {
        
        await mongoose.connect(process.env.mongodb_connect);
        console.log("db connected sucessfully");
    
    }
    catch(error){
        console.log(error);
        
    }
}
export default dbconnect;                           