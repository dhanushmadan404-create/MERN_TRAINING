import { Router } from "express";
import { Register } from "../Controller/auth.controller.js";
 const authorization=Router()

authorization.post("/register",Register)

authorization.post("/login",()=>{

})

export default authorization