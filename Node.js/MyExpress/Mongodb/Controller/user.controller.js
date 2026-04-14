import { CreateUser,getUser } from "../Services/user.service.js";
// insert
async function createUser(req,res) {
    const {email,password}=req.body
    const result=await CreateUser(email,password)
    res.json(result)
}
// get
async function readUser(req,res){
    const result=await getUser()
    res.json(result)
} 
export{createUser,readUser}