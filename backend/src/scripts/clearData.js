import dotenv from "dotenv";
import connectDB from "../config/db.js";
import Product from "../models/Product.js";
import Order from "../models/Order.js";
import Notification from "../models/Notification.js";
import User from "../models/User.js";

dotenv.config();
await connectDB();

await Product.deleteMany();
await Order.deleteMany();
await Notification.deleteMany();
await User.deleteMany();

console.log("🗑️ All collections cleared.");
process.exit();
