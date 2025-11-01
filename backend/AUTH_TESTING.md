# Backend Authentication Testing Guide

## 🔧 Setup Steps

### 1. Configure MongoDB Connection

Edit `backend/.env` and replace with your MongoDB Atlas URI:

```env
PORT=5000
MONGO_URI=mongodb+srv://your-username:your-password@your-cluster.mongodb.net/ecommerce?retryWrites=true&w=majority
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

**Get MongoDB URI from MongoDB Atlas:**
1. Go to https://cloud.mongodb.com
2. Create a free cluster (if you haven't)
3. Click "Connect" → "Connect your application"
4. Copy the connection string
5. Replace `<password>` with your database password

### 2. Seed Admin User

```bash
cd backend
npm run seed:admin
```

**Expected Output:**
```
✅ MongoDB Connected
✅ Admin user seeded: admin@demo.com
📧 Email: admin@demo.com
🔑 Password: Admin123!
```

### 3. Start the Server

```bash
npm run dev
```

**Expected Output:**
```
✅ Server running on port 5000
✅ MongoDB Connected
```

## 🧪 Testing Authentication

### Test 1: Health Check
```bash
GET http://localhost:5000/api/health
```

**Expected Response:**
```json
{"status":"ok"}
```

### Test 2: Login (Success)

**Request:**
```bash
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "admin@demo.com",
  "password": "Admin123!"
}
```

**Expected Response:**
```json
{
  "_id": "...",
  "name": "Admin",
  "email": "admin@demo.com",
  "role": "admin",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Test 3: Login (Failed - Wrong Password)

**Request:**
```bash
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "admin@demo.com",
  "password": "wrongpassword"
}
```

**Expected Response:**
```json
{
  "message": "Invalid credentials"
}
```

### Test 4: Protected Route (Example)

Save the token from the login response, then use it:

**Request:**
```bash
GET http://localhost:5000/api/protected-route
Authorization: Bearer <your-token-here>
```

## 📋 Using Postman

1. **Create a new request**
2. **Method**: POST
3. **URL**: `http://localhost:5000/api/auth/login`
4. **Headers**:
   - Key: `Content-Type`
   - Value: `application/json`
5. **Body** (raw JSON):
   ```json
   {
     "email": "admin@demo.com",
     "password": "Admin123!"
   }
   ```
6. **Click Send**
7. **Copy the token** from the response
8. **For protected routes**, add header:
   - Key: `Authorization`
   - Value: `Bearer <paste-token-here>`

## 🐛 Troubleshooting

### "MongooseError: The `uri` parameter to `openUri()` must be a string"
- Update your `.env` file with a valid MongoDB URI

### "Invalid credentials"
- Make sure you ran `npm run seed:admin`
- Check email/password match exactly

### "No token provided"
- Add `Authorization: Bearer <token>` header to protected routes

### Port already in use
- Change PORT in `.env` or stop other services on port 5000

## ✅ Success Checklist

- [ ] MongoDB URI configured in `.env`
- [ ] Admin user seeded successfully
- [ ] Server starts without errors
- [ ] Login returns a valid token
- [ ] Token can be used for protected routes
