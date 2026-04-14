import { JWTverify } from "../helper/Jwt.helper"
export default VerifyToken=async(res,req,next)=>{

    const Header=req.header["authorization"]
    const [word,token]=Header.split(" ")
    console.log(token)
    if(token){
        
    }
    else{
        JWTverify(token,req.body.email)
    }
}