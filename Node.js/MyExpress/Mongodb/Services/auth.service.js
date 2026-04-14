import e from "express";
import { getDB } from "../Config/db.js";

export const registerUser = async (name, email, hashedPassword) => {
  const DB_name = await getDB();
  //first check
  const checkout = await DB_name.collection("tutorial").findOne({
    email: email,
  });
  if (checkout) {
    return {
      message: "emil aready exist",
      status: false,
    };
  }
  await DB_name.collection("tutorial").insertOne({
    name,
    email,
    password: hashedPassword,
  });
  return {
    message: "success",
    status: true,
  };
};
import { PassVerify } from "../helper/auth.js";
import {JWTtoken} from "../helper/Jwt.helper.js"


export const loginUser = async(email,password) => {
  const check=await DB_name.collection("tutorial").findOne({
    email:email
  })
  if (check===null){
    return {
      message:"Invalid Email"
    }
  }else{

    const validationPassword=PassVerify(password,check.password)
    if (validationPassword==false){
      return {
        message:"Invalid Password"
      }

    }else{
      const token=JWTtoken(email)
      if (token){
        return{
          status:true,
          message:{
            token:token,
            check:check._id}
        }
      }else{
        return{
          status:false,
          message:"Invalid email and password"
        }
      }

    }

  }
};
