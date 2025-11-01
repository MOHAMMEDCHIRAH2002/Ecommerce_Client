import 'dotenv/config';
import mongoose from 'mongoose';
import User from '../models/User.js';

const adminData = {
  name: "Admin",
  email: "admin@demo.com",
  password: "Admin123!",
  role: "admin",
};

const run = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB Connected');

    await User.deleteMany();
    await User.create(adminData);
    console.log('✅ Admin user seeded:', adminData.email);
    console.log('📧 Email:', adminData.email);
    console.log('🔑 Password:', adminData.password);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

run();
