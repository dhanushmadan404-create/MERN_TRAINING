console.log("Hello world NOde")
import express from 'express'
import * as Dotenv from 'dotenv'
import {MongoDbClint} from 'mongodb'
const app = express()
const url=""
export const client=new MongoDbClint(url)
await client.connect()
const port = 3000
console.log(process.env.SECRET_KEY)
app.get('/', (req, res) => {  //request and response
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})


