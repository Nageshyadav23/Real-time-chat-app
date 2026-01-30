import User from "../models/usermodels.js";
import bcryptjs from "bcryptjs";
import jwttoken from "../utils/jwtwebtoken.js"

export const userRegister=async(req,res)=>{
try{
 const {fullname,username,email,gender,password,profilepic}=req.body;
 const user= await User.findOne({username,email});
 if(user) return res.status(500).send({success:false,message:"username or email already exist"});
 const hashpassword= bcryptjs.hashSync(password,10);
 const profileboy=profilepic || `https://avatar.iran.liara.run/public/boy?username=${username}`;
 const profilegirl=profilepic || `https://avatar.iran.liara.run/public/girl?username=${username}`;
 const newUser=new User({
    fullname,
    username,
    email,
    password:hashpassword,
    gender,
    profilepic:gender=="male"?profileboy : profilegirl,
 })
 if(newUser){
    await newUser.save();
    jwttoken(newUser._id,res)
 }
 else{
    res.status(500).send({success:false,message:"Invalid user data"});
 }

 res.status(201).send({
    _id: newUser._id,
    fullname:newUser.fullname,
    username:newUser.username,
    profilepic:newUser.profilepic,
    email:newUser.email,
 })
}
catch(error){
res.status(500).send({
    success:false,message:error
})
 console.log(error);
 
}
}

export const userlogin=async(req,res)=>{
   try{
      const {email,password}=req.body;
      const user=await User.findOne({email});
      if(!user) return res.status(500).send({success:false,message:"email not valid"});
      const comparePass=bcryptjs.compareSync(password,user.password || " ");
      if(!comparePass) return res.status(500).send({success:false,message:"password not valid"});

      jwttoken(user._id,res)
      res.status(200).send({
         _id: user._id,
         fullname:user.fullname,
         username:user.username,
         profilepic:user.profilepic,
         email:user.email,
         message:"Successfully Logined"
      })
   }
   catch(error){
      res.status(500).send({
         success:false,message:error
     })
      console.log(error);
      
   }
}

export const userlogout=async(req,res)=>{
   try {
      res.cookie('jwt','',{
         maxage:0
      })
      res.status(200).send({message:"user logout"});
      
   } catch (error) {
      res.status(500).send({
         success:false,message:error
     })
      console.log(error);
      
   }
}
