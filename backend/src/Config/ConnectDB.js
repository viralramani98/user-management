import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const MONGO_DB_URL = process.env.MONGO_URL;

export async function ConnectDB() {
  try {
    await mongoose.connect(MONGO_DB_URL);
    console.log("MongoDB Connected");
    
  } catch (error) {
    console.log("ERROR WHILE CONNECTING TO DATABASE", error.massage);
  }
}
