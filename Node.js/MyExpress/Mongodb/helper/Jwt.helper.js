// generate token 
// verification
import jwt from "jsonwebtoken"
import { configDotenv } from "dotenv"
configDotenv()
export async function JWTtoken(payload) {
    return jwt.sign(payload,process.env.SECRET_KEY,{
        algorithm:"HS256",
        expires:60*60

    })
    
}

export async function  JWTverify(token,PayLoad) {
    return jwt.verify(token,PayLoad)
    
}