import { MongoClient } from "mongodb";
import { configDotenv } from "dotenv";
configDotenv();
let client;
async function connectDB() {
  try {
    client = new MongoClient(process.env.URL);
    await client.connect();
    console.log("db connected");
  } catch (err) {
    console.log(err);
  }
}
async function getDB() {
  const DB = client.db(process.env.DB_NAME);
  return DB;
}

export { connectDB, getDB };
