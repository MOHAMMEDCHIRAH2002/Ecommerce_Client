import 'dotenv/config';
import mongoose from 'mongoose';
import Product from '../models/Product.js';

const products = [
  // Cosmetics
  {
    title: "Hydrating Face Cream",
    slug: "hydrating-face-cream",
    category: "cosmetics",
    price: 29.99,
    stock: 150,
    rating: 4.7,
    images: [
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400",
    ],
    shortDesc: "Nourishing daily moisturizer for all skin types",
    longDesc: "Our premium hydrating face cream provides deep moisture while protecting your skin with natural ingredients. Perfect for daily use, morning and night.",
    tags: ["moisturizer", "hydrating", "daily-care", "all-skin-types"],
  },
  {
    title: "Matte Red Lipstick",
    slug: "matte-red-lipstick",
    category: "cosmetics",
    price: 19.99,
    stock: 200,
    rating: 4.9,
    images: [
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400",
    ],
    shortDesc: "Long-lasting matte finish lipstick",
    longDesc: "Bold, vibrant red with a comfortable matte finish that lasts all day. Enriched with vitamin E for smooth application.",
    tags: ["lipstick", "matte", "red", "long-lasting"],
  },
  {
    title: "Vitamin C Serum",
    slug: "vitamin-c-serum",
    category: "cosmetics",
    price: 39.99,
    stock: 120,
    rating: 4.8,
    images: [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400",
    ],
    shortDesc: "Brightening anti-aging serum",
    longDesc: "Powerful vitamin C formula that brightens skin, reduces dark spots, and fights signs of aging. Suitable for all skin types.",
    tags: ["serum", "vitamin-c", "brightening", "anti-aging"],
  },
  {
    title: "Gentle Facial Cleanser",
    slug: "gentle-facial-cleanser",
    category: "cosmetics",
    price: 24.99,
    stock: 180,
    rating: 4.6,
    images: [
      "https://images.unsplash.com/photo-1556228852-80a122ab5f86?w=400",
    ],
    shortDesc: "Soothing daily cleanser for sensitive skin",
    longDesc: "pH-balanced formula gently removes impurities without stripping natural oils. Perfect for sensitive and dry skin.",
    tags: ["cleanser", "gentle", "sensitive-skin", "daily-use"],
  },
  {
    title: "Luxury Eye Shadow Palette",
    slug: "luxury-eye-shadow-palette",
    category: "cosmetics",
    price: 49.99,
    stock: 90,
    rating: 4.9,
    images: [
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400",
    ],
    shortDesc: "12 versatile shades for any occasion",
    longDesc: "Professional-grade eye shadow palette with matte, shimmer, and metallic finishes. Highly pigmented and blendable.",
    tags: ["eyeshadow", "palette", "makeup", "professional"],
  },
  {
    title: "Nourishing Hair Mask",
    slug: "nourishing-hair-mask",
    category: "cosmetics",
    price: 34.99,
    stock: 140,
    rating: 4.7,
    images: [
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400",
    ],
    shortDesc: "Deep conditioning treatment for damaged hair",
    longDesc: "Intensive repair mask with argan oil and keratin. Restores shine and softness to dry, damaged hair.",
    tags: ["hair-care", "mask", "conditioning", "repair"],
  },

  // Food Products
  {
    title: "Organic Honey (500g)",
    slug: "organic-honey-500g",
    category: "food",
    price: 15.99,
    stock: 250,
    rating: 4.8,
    images: [
      "https://images.unsplash.com/photo-1587049352846-4a222e784778?w=400",
    ],
    shortDesc: "Pure raw organic honey",
    longDesc: "100% pure, unprocessed organic honey harvested from local wildflowers. Rich in antioxidants and natural enzymes.",
    tags: ["honey", "organic", "natural", "sweetener"],
  },
  {
    title: "Premium Chocolate Bar",
    slug: "premium-chocolate-bar",
    category: "food",
    price: 8.99,
    stock: 300,
    rating: 4.9,
    images: [
      "https://images.unsplash.com/photo-1511381939415-e44015466834?w=400",
    ],
    shortDesc: "70% dark chocolate with sea salt",
    longDesc: "Artisan dark chocolate made from single-origin cacao beans. Perfectly balanced with a hint of sea salt.",
    tags: ["chocolate", "dark-chocolate", "premium", "artisan"],
  },
  {
    title: "Almond Butter (340g)",
    slug: "almond-butter-340g",
    category: "food",
    price: 12.99,
    stock: 180,
    rating: 4.7,
    images: [
      "https://images.unsplash.com/photo-1520591053910-f80ca1d4ad33?w=400",
    ],
    shortDesc: "Creamy roasted almond butter",
    longDesc: "All-natural almond butter with no added sugar or preservatives. Perfect for smoothies, toast, or snacking.",
    tags: ["almond-butter", "spread", "protein", "natural"],
  },
  {
    title: "Green Tea Collection (50 bags)",
    slug: "green-tea-collection",
    category: "food",
    price: 18.99,
    stock: 220,
    rating: 4.8,
    images: [
      "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400",
    ],
    shortDesc: "Premium green tea variety pack",
    longDesc: "Curated selection of 5 premium green teas from Japan and China. Rich in antioxidants and natural flavors.",
    tags: ["tea", "green-tea", "organic", "antioxidants"],
  },
  {
    title: "Extra Virgin Olive Oil (750ml)",
    slug: "extra-virgin-olive-oil",
    category: "food",
    price: 22.99,
    stock: 160,
    rating: 4.9,
    images: [
      "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400",
    ],
    shortDesc: "Cold-pressed Mediterranean olive oil",
    longDesc: "Premium quality extra virgin olive oil from hand-picked olives. Perfect for cooking, salads, and dipping.",
    tags: ["olive-oil", "cooking", "mediterranean", "healthy"],
  },
  {
    title: "Mixed Nuts Snack Pack (500g)",
    slug: "mixed-nuts-snack-pack",
    category: "food",
    price: 16.99,
    stock: 200,
    rating: 4.6,
    images: [
      "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=400",
    ],
    shortDesc: "Roasted and salted premium mixed nuts",
    longDesc: "Delicious blend of almonds, cashews, walnuts, and pecans. Lightly roasted and seasoned for the perfect snack.",
    tags: ["nuts", "snack", "protein", "healthy"],
  },
];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB Connected');

    await Product.deleteMany();
    console.log('🗑️  Cleared existing products');

    await Product.insertMany(products);
    console.log(`✅ ${products.length} products seeded successfully`);
    console.log(`   - ${products.filter(p => p.category === 'cosmetics').length} cosmetics`);
    console.log(`   - ${products.filter(p => p.category === 'food').length} food products`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

seedProducts();
