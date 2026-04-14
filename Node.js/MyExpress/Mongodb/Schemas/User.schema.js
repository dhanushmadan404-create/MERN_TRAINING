// // name:string

// age:number 

import Joi from "joi"

export const UserSchemas=Joi.object({
    Email:Joi.string().min(13),
    password:Joi.number().min(18).max(60)
}
)