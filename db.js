// db.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// Load .env from this file's directory (works regardless of process.cwd())
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, ".env") });

const connectDB = async () => {
  try {
    // Use MONGO_URI from .env, or fall back to local MongoDB
    const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/smartcampus";
    if (!process.env.MONGO_URI) {
      console.warn("⚠️  MONGO_URI not set — using fallback:", uri);
    }

    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log("✅ MongoDB connected successfully");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    process.exit(1);
  }
};

export default connectDB;
