import jwt from "jsonwebtoken"

const jwttoken= (userid,res)=>{
    const token=jwt.sign({userid},process.env.jwt_secret,{
    expiresIn:"30d"
    })

res.cookie('jwt',token,{
    maxage:30*24*60*60*1000,
    httpOnly:true,
    sameSite:"strict",
    secure:process.env.SECURE !=="development"
})
}
export default jwttoken;