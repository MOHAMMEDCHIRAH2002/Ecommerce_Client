import dotenv from "dotenv";
import connectDB from "../config/db.js";
import User from "../models/User.js";

dotenv.config();
await connectDB();

const admin = {
  name: "Admin",
  email: "admin@demo.com",
  password: "Admin123!",
  role: "admin",
};

await User.deleteMany();
await User.create(admin);
console.log("✅ Admin seeded:", admin.email);
process.exit();
