import dotenv from "dotenv";
import connectDB from "../config/db.js";
import Product from "../models/Product.js";
import Order from "../models/Order.js";

dotenv.config();
await connectDB();

// Sample products
const cosmetics = [
  {
    title: "Hydrating Serum",
    slug: "hydrating-serum",
    category: "cosmetics",
    price: 199,
    stock: 50,
    rating: 4.8,
    images: ["https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400"],
    shortDesc: "Glow serum for radiant skin",
    longDesc: "Professional-grade hydrating serum that deeply moisturizes and revitalizes your skin.",
    tags: ["skincare", "serum", "hydration"],
  },
  {
    title: "Matte Lipstick",
    slug: "matte-lipstick",
    category: "cosmetics",
    price: 89,
    stock: 80,
    rating: 4.6,
    images: ["https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400"],
    shortDesc: "Long-lasting matte finish",
    longDesc: "Premium matte lipstick with rich pigmentation and all-day wear.",
    tags: ["makeup", "lipstick", "matte"],
  },
  {
    title: "Aloe Vera Cream",
    slug: "aloe-vera-cream",
    category: "cosmetics",
    price: 129,
    stock: 40,
    rating: 4.5,
    images: ["https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400"],
    shortDesc: "Soothing moisturizer",
    longDesc: "Natural aloe vera cream that calms and hydrates sensitive skin.",
    tags: ["skincare", "aloe", "moisturizer"],
  },
];

const food = [
  {
    title: "Organic Honey",
    slug: "organic-honey",
    category: "food",
    price: 75,
    stock: 60,
    rating: 4.9,
    images: ["https://images.unsplash.com/photo-1587049352846-4a222e784a4e?w=400"],
    shortDesc: "Pure mountain honey",
    longDesc: "100% pure organic honey harvested from mountain wildflowers.",
    tags: ["organic", "honey", "natural"],
  },
  {
    title: "Moroccan Olive Oil",
    slug: "olive-oil",
    category: "food",
    price: 95,
    stock: 70,
    rating: 4.7,
    images: ["https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400"],
    shortDesc: "Cold pressed extra virgin",
    longDesc: "Premium Moroccan olive oil, cold-pressed for maximum flavor and health benefits.",
    tags: ["olive", "organic", "oil"],
  },
  {
    title: "Couscous 1kg",
    slug: "couscous-1kg",
    category: "food",
    price: 25,
    stock: 100,
    rating: 4.3,
    images: ["https://images.unsplash.com/photo-1609501676725-7186f017a4b7?w=400"],
    shortDesc: "Traditional semolina",
    longDesc: "Authentic Moroccan couscous made from premium durum wheat semolina.",
    tags: ["grain", "traditional", "couscous"],
  },
];

const allProducts = [...cosmetics, ...food];

await Product.deleteMany();
await Order.deleteMany();

const insertedProducts = await Product.insertMany(allProducts);
console.log(`✅ Inserted ${insertedProducts.length} products`);

// Optional sample orders
const firstProduct = insertedProducts[0];
await Order.create({
  items: [
    {
      productId: firstProduct._id,
      title: firstProduct.title,
      price: firstProduct.price,
      qty: 2,
      category: firstProduct.category,
    },
  ],
  subtotal: firstProduct.price * 2,
  deliveryFee: 10,
  total: firstProduct.price * 2 + 10,
  customer: {
    name: "Amina",
    phone: "0612345678",
    email: "amina@example.com",
    address: "123 Rue Mohammed V",
    city: "Casablanca",
    notes: "Test order",
  },
  status: "PLACED",
  events: [{ at: new Date(), status: "PLACED", note: "Test order created" }],
});

console.log("✅ Sample order created");
console.log("🌱 Seed data ready");
process.exit();
