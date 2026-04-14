import express from "express";
import cors from "cors";
import mongoose, { Mongoose } from "mongoose";
import { configDotenv } from "dotenv";
configDotenv()
const app = express();
const port = 8080;

app.use(express.json());
app.use(cors());
Mongoose.connect(process.env.MONGODB)
let data = [
  { id: 1, name: "dhanush", age: 19 },
  { id: 2, name: "mark", age: 10 },
  { id: 3, name: "hanush", age: 90 },
  { id: 4, name: "madan", age: 21 }
];

app.get("/", (request, response) => {
  response.send(data);
});

app.post("/post", (request, response) => {
  data.push(request.body);
  response.send(data);
});

app.put("/put/:id", (request, response) => {
  let id = Number(request.params.id);

  let mark = data.find((value) => value.id === id);

  if (!mark) {
    return response.send("User not found");
  }

  mark.name = request.body.name;
  mark.age = request.body.age;

  response.send(data);
});

app.delete("/delete/:id", (request, response) => {
  let id = Number(request.params.id);

  data = data.filter((value) => value.id !== id);

  response.send(data);
});

app.listen(process.env.PORT, () => {
  console.log("Server running on port 8080");
});