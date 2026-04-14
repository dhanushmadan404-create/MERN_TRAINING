import { getDB } from "../Config/db.js";

// create user
async function CreateUser(email, password) {

  const db = await getDB();

  const data = {
    email,
    password
  };

  const result = await db.collection("tutorial").insertOne(data);

  return {
    message: "Created",
    result: result
  };
}

// get users
async function getUser() {

  const db = await getDB();

  const result = await db.collection("tutorial").find().toArray();

  return {
    message: "Get Successfully",
    result: result
  };
}

export { CreateUser, getUser };