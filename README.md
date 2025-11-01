# MERN E-Commerce — Cash on Delivery (Cosmetics & Food)

A full-stack e-commerce platform built with the MERN stack, supporting **Cash on Delivery** payments for cosmetics and food products.

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│                   MERN E-Commerce COD                   │
└─────────────────────────────────────────────────────────┘

  Frontend (Client)                  Admin (Backoffice)
  React + Vite + Tailwind            React + Vite + Recharts
         │                                    │
         │                                    │
         └────────────┬───────────────────────┘
                      │
                      ▼
              REST API (Backend)
              Node + Express + MongoDB
                      │
                      ▼
                  MongoDB Atlas
```

## 📁 Project Structure

```
ecommerce-cod/
├── backend/          # Node.js + Express + MongoDB API
│   ├── src/
│   │   ├── config/      # Database connection
│   │   ├── models/      # Mongoose schemas (User, Product, Order, Notification)
│   │   ├── routes/      # API routes
│   │   ├── controllers/ # Business logic
│   │   ├── middlewares/ # Auth, error handling
│   │   └── server.js    # App entry point
│   ├── .env.example
│   └── package.json
│
├── client/           # React storefront (customer-facing)
│   ├── src/
│   │   ├── pages/       # Home, Shop, Cart, Checkout, Tracking
│   │   ├── components/  # Reusable UI components
│   │   ├── store/       # Zustand state management
│   │   └── api/         # Axios API client
│   ├── .env.example
│   └── package.json
│
├── admin/            # React dashboard (admin panel)
│   ├── src/
│   │   ├── pages/       # Dashboard, Orders, Products
│   │   ├── components/  # Charts, tables, forms
│   │   └── api/         # Axios API client
│   ├── .env.example
│   └── package.json
│
├── README.md
├── .gitignore
└── package.json      # Root scripts
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd ecommerce-cod
   ```

2. **Set up environment variables**

   Create `.env` files in `backend/`, `client/`, and `admin/` based on `.env.example` templates.

   **Backend (`backend/.env`)**:
   ```env
   PORT=5000
   MONGO_URI=mongodb+srv://...
   JWT_SECRET=your_secret_key
   ```

   **Client (`client/.env`)**:
   ```env
   VITE_API_URL=http://localhost:5000
   ```

   **Admin (`admin/.env`)**:
   ```env
   VITE_API_URL=http://localhost:5000
   ```

3. **Install dependencies**

   Navigate to each workspace and install:
   ```bash
   cd backend && npm install
   cd ../client && npm install
   cd ../admin && npm install
   ```

### Running the Application

From the **root directory**, use these commands:

```bash
# Start backend server (http://localhost:5000)
npm run start:backend

# Start client storefront (http://localhost:5173)
npm run start:client

# Start admin dashboard (http://localhost:5174)
npm run start:admin
```

Or run each manually:
```bash
cd backend && npm run dev
cd client && npm run dev
cd admin && npm run dev
```

### Seeding Data

```bash
cd backend
npm run seed
```

This creates:
- 1 admin user
- 12 sample products (6 cosmetics, 6 food)
- (Optional) sample orders

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB + Mongoose
- **Auth**: JWT + bcryptjs
- **Middleware**: CORS, Morgan, Express JSON

### Frontend (Client)
- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **State**: Zustand (cart management)
- **HTTP**: Axios

### Admin (Backoffice)
- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **HTTP**: Axios

## 🎯 Key Features

### Customer Experience (Client)
- 🛍️ Browse products by category (Cosmetics / Food)
- 🔍 Search and filter (price, rating, category)
- 🛒 Shopping cart with persistence
- 💵 **Cash on Delivery** checkout
- 📦 Order tracking by ID

### Admin Panel
- 📊 Dashboard with KPIs and charts
- 📋 Order management with status updates
- ✏️ Product CRUD operations
- 🔔 Real-time notifications
- 📈 Sales and revenue analytics

## 📦 API Endpoints

### Auth
- `POST /api/auth/login` — Admin login

### Products
- `GET /api/products` — List products (with filters)
- `GET /api/products/:id` — Get product details
- `POST /api/products` — Create product (admin)
- `PUT /api/products/:id` — Update product (admin)
- `DELETE /api/products/:id` — Delete product (admin)

### Orders
- `POST /api/orders` — Create COD order
- `GET /api/orders` — List orders (admin)
- `GET /api/orders/:id` — Order details
- `PUT /api/orders/:id/status` — Update order status (admin)
- `GET /api/orders/track/:id` — Public order tracking

### Notifications
- `GET /api/notifications` — List notifications (admin)
- `PUT /api/notifications/:id/read` — Mark as read

### Stats
- `GET /api/stats` — Dashboard analytics (admin)

## 🔐 Security

- Admin routes protected with JWT authentication
- Password hashing with bcryptjs
- CORS configured for development
- Input validation on all endpoints

## 📄 License

MIT

---

**Built with ❤️ using the MERN stack**
