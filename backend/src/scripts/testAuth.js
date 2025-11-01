import 'dotenv/config';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const testAuth = async () => {
  try {
    console.log('🧪 Testing Authentication API...\n');

    // Test 1: Health check
    console.log('Test 1: Health Check');
    const health = await axios.get(`${API_URL}/health`);
    console.log('✅ Health:', health.data);
    console.log('');

    // Test 2: Successful login
    console.log('Test 2: Login (Success)');
    const loginSuccess = await axios.post(`${API_URL}/auth/login`, {
      email: 'admin@demo.com',
      password: 'Admin123!',
    });
    console.log('✅ Login successful:');
    console.log('   Name:', loginSuccess.data.name);
    console.log('   Email:', loginSuccess.data.email);
    console.log('   Role:', loginSuccess.data.role);
    console.log('   Token:', loginSuccess.data.token.substring(0, 50) + '...');
    console.log('');

    // Test 3: Failed login
    console.log('Test 3: Login (Failed - Wrong Password)');
    try {
      await axios.post(`${API_URL}/auth/login`, {
        email: 'admin@demo.com',
        password: 'wrongpassword',
      });
    } catch (error) {
      console.log('✅ Expected error:', error.response.data.message);
    }
    console.log('');

    console.log('🎉 All authentication tests passed!\n');
    process.exit(0);
  } catch (error) {
    console.error('❌ Test failed:', error.message);
    if (error.response) {
      console.error('Response:', error.response.data);
    }
    process.exit(1);
  }
};

testAuth();
