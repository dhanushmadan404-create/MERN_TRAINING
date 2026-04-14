
import { registerUser } from "../Services/auth.service.js"
import { generatepassword } from "../helper/auth.js"

import { loginUser } from "../Services/auth.service.js"

export async function Register(request,response){
// username should store
// email
// password
    const {name,email,password}=request.body
    const hashedPassword=generatepassword(password)
    const Validation=await registerUser(name,email,hashedPassword)
    if (Validation.status){
        response.json( Validation.message)
    }else{
        response.json( Validation.message)
    }

}
function Login(request,response){
    const {email}=request.body
    const token =loginUser(email)
    response.json({
        token:token
    }) 
        


}