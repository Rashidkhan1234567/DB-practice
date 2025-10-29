import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import { User } from "./model/user.js";

const app = express();

app.use(express.json());
app.use(cors());

connectDB();

app.post("/createacc", async (req, res) => {
  const { username, password, email } = req.body;
  if (!username || !password || !email) {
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
});
app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "Email not found!" });
    }

    if (user.password !== password) {
      return res
        .status(401)
        .json({ success: false, message: "Incorrect password!" });
    }
    res.status(200).json({ success: true, message: "Login successful", user });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

app.listen(5000, () => console.log("🚀 Server running on port 5000"));
