# Backend API - E-Commerce COD

Node.js + Express + MongoDB backend for the e-commerce platform.

## 🚀 Getting Started

### Prerequisites

- Node.js v18+
- MongoDB (local or Atlas)

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**

   Copy `.env.example` to `.env` and update the values:
   ```bash
   cp .env.example .env
   ```

   Update `.env` with your credentials:
   ```env
   PORT=5000
   MONGO_URI=mongodb+srv://username:password@cluster/ecommerce
   JWT_SECRET=your_secure_random_secret
   ```

3. **Run the server**

   Development mode (with auto-reload):
   ```bash
   npm run dev
   ```

   Production mode:
   ```bash
   npm start
   ```

4. **Test the API**

   Visit http://localhost:5000/api/health

   Expected response:
   ```json
   {"status":"ok"}
   ```

## 📁 Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── controllers/           # Business logic (placeholder)
│   ├── routes/                # API routes (placeholder)
│   ├── models/                # Mongoose schemas (placeholder)
│   ├── middlewares/           # Auth, error handling (placeholder)
│   └── server.js              # Express app entry point
├── .env.example               # Environment template
├── package.json
└── README.md
```

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Auth**: JWT + bcryptjs
- **Dev Tools**: nodemon, morgan (logger)
- **Middleware**: CORS, express.json

## 📦 Scripts

- `npm start` — Start production server
- `npm run dev` — Start development server with auto-reload

## 🔜 Next Steps

- Add Mongoose models (User, Product, Order, Notification)
- Implement authentication routes
- Create product, order, and stats endpoints
- Add error handling middleware
- Create seed scripts

## ✅ Expected Output

When running `npm run dev`, you should see:

```
✅ Server running on port 5000
✅ MongoDB Connected
```
