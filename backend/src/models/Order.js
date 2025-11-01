import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  items: [
    {
      productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
      title: String,
      price: Number,
      qty: Number,
    },
  ],
  subtotal: Number,
  deliveryFee: Number,
  total: Number,
  customer: {
    name: String,
    phone: String,
    email: String,
    address: String,
    city: String,
    notes: String,
  },
  status: {
    type: String,
    enum: [
      "PLACED",
      "CONFIRMED",
      "PACKED",
      "OUT_FOR_DELIVERY",
      "DELIVERED",
      "CANCELLED",
      "RETURNED",
    ],
    default: "PLACED",
  },
  events: [
    {
      at: { type: Date, default: Date.now },
      status: String,
      note: String,
    },
  ],
  assignedCourier: String,
  createdAt: { type: Date, default: Date.now },
});

orderSchema.index({ status: 1 });
export default mongoose.model("Order", orderSchema);
