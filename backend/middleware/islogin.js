import jwt from "jsonwebtoken";
import User from "../models/usermodels.js";

const islogin=(req,res,next)=>{
    try {
    
        const token=req.cookies.jwt;
        console.log(token);
        if(!token) return res.status(500).send({success:false,message:"user unauthorizied"});
        const decode=jwt.verify(token,process.env.jwt_secret);
        if(!decode) return res.status(500).send({success:false,message:"user unauthorizied - invalid token"});
        const user= User.findById(decode.userid).select(".password");
        if(!user) return res.status(500).send({success:false,message:"user not found"});
        req.user=user,
        console.log('success');
        
        next()
    } catch (error) {
        console.log(`error in islogin middleware ${error.message}`);
        res.status(500).send({
            success:false,
            message:error
        })
        
        
    }
}
export default islogin;