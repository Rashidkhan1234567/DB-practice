import express from "express";
import { createAcc, loginUser } from "../controller/authcontroller.js";
const router = express.Router();

router.post("/login", loginUser)
router.post("/createacc", createAcc)

export default router;