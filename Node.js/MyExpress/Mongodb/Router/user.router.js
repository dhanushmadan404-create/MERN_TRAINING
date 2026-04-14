import { createUser,readUser } from "../Controller/user.controller.js";
import express from "express"
import { validateSchema } from "../Middleware/Validate.schemas.js";
import { UserSchemas } from "../Schemas/User.schema.js";
const router=express.Router()
// post user data
router.post("/",validateSchema(UserSchemas),createUser)
// get data from user 
router.get("/",readUser)

export default router