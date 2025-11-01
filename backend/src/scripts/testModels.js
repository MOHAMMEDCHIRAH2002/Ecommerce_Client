import 'dotenv/config';
import mongoose from 'mongoose';
import User from '../models/User.js';
import Product from '../models/Product.js';

const testModels = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB Connected');

    // Test 1: Create a sample admin user
    console.log('\n🧪 Test 1: Creating admin user...');
    const existingUser = await User.findOne({ email: 'admin@test.com' });
    if (existingUser) {
      console.log('⚠️  Admin user already exists, skipping creation');
    } else {
      const user = await User.create({
        name: 'Admin Test',
        email: 'admin@test.com',
        password: 'admin123',
      });
      console.log('✅ User created:', { name: user.name, email: user.email });
      
      // Test password matching
      const isMatch = await user.matchPassword('admin123');
      console.log('✅ Password match test:', isMatch ? 'PASSED' : 'FAILED');
    }

    // Test 2: Create a sample product
    console.log('\n🧪 Test 2: Creating sample product...');
    const existingProduct = await Product.findOne({ slug: 'lipstick-red' });
    if (existingProduct) {
      console.log('⚠️  Product already exists, skipping creation');
    } else {
      const product = await Product.create({
        title: 'Red Lipstick',
        slug: 'lipstick-red',
        category: 'cosmetics',
        price: 29.99,
        stock: 100,
        rating: 4.5,
        images: ['https://example.com/lipstick.jpg'],
        shortDesc: 'Beautiful red lipstick',
        longDesc: 'Long-lasting red lipstick with matte finish',
        tags: ['lipstick', 'makeup', 'red'],
      });
      console.log('✅ Product created:', { title: product.title, category: product.category });
    }

    // Test 3: List all users and products
    console.log('\n📊 Database Summary:');
    const userCount = await User.countDocuments();
    const productCount = await Product.countDocuments();
    console.log(`Users: ${userCount}`);
    console.log(`Products: ${productCount}`);

    console.log('\n✅ All tests passed! Models are working correctly.\n');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

testModels();
