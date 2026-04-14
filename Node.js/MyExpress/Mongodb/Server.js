import { configDotenv } from "dotenv";
import { connectDB } from "./Config/db.js";
import express from "express"
import router  from "./Router/user.router.js";
import { getDB } from "./Config/db.js";
import authorization from "./Router/Authorization.router.js";
configDotenv()
const app=express()
// express.json 
app.use(express.json())

async function startServer() {

  await connectDB()

  // ? ROuter connection
  app.use("/api/user", router)
  app.use("/Register",authorization)

// !demo

  app.get("/", async (req, res) => {
    const db =await getDB()
    const result = await db.collection("tutorial").find().toArray()
    res.json(result)
  })

// ! start

  app.listen(process.env.PORT, () => {
    console.log("Node connected successfully")
  })

}

startServer()