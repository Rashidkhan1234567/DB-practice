import mongoose from "mongoose";
import { config } from "./config.js";

const connectDB = async () => {
    try {
        await mongoose.connect(config.dbUrl);     
        console.log('MongoDB connected...');
    } catch (error) {
        console.log('Error connecting to database', error.message);
    }
}

export default connectDB;