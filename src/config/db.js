import mongoose from "mongoose";
import {env} from "./env.js";

export const connectDB = async () => {
    try{
        await mongoose.connect(env.mongoUri)
        console.log("Database connected successfully");

    }catch (error){
        console.error("Database connection failed:", error);
        process.exit(1);
    }
}