import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  category: { type: String, enum: ["cosmetics", "food"], required: true },
  price: { type: Number, required: true },
  stock: { type: Number, default: 0 },
  rating: { type: Number, default: 0 },
  images: [{ type: String }],
  shortDesc: String,
  longDesc: String,
  tags: [String],
  createdAt: { type: Date, default: Date.now },
});

productSchema.index({ category: 1 });
export default mongoose.model("Product", productSchema);
