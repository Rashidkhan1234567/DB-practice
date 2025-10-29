import mongoose from "mongoose";
import { User } from "../model/user";

function loginUser(req, res) {
  console.log("Login user");
}

async function createAcc(req, res) {
  const { username, password } = req.body;
  if (!username || !password) {
    return res
      .status(400)
      .json({ message: "Username and password are required" });
  }
   const existUser = await User.findOne({ email });
   if (existUser) {
     return res.status(400).json({ message: "email already exists" });
   }
    const newUser = new User({ username, email, password });
    await newUser.save();
    res.status(201).json({ message: "User created successfully" });
}

export { loginUser, createAcc };
