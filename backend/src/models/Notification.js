import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema({
  orderId: { type: mongoose.Schema.Types.ObjectId, ref: "Order" },
  type: { type: String, enum: ["ORDER_PLACED", "STATUS_CHANGED"], required: true },
  message: String,
  createdAt: { type: Date, default: Date.now },
  read: { type: Boolean, default: false },
});

notificationSchema.index({ read: 1, createdAt: -1 });
export default mongoose.model("Notification", notificationSchema);
