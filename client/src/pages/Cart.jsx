import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../store/cartStore";

export default function Cart() {
  const { items, remove, updateQty, subtotal } = useCart();
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.4,
      },
    },
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-cream-50 via-white to-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="card p-12 md:p-16 text-center bg-gradient-to-br from-primary-50 via-white to-secondary-50"
          >
            <motion.div
              animate={{ 
                y: [0, -10, 0],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="text-8xl mb-6"
            >
              🛒
            </motion.div>
            <p className="text-gray-600 text-2xl mb-6 font-semibold">Your cart is empty</p>
            <p className="text-gray-500 mb-8">Discover amazing products and add them to your cart!</p>
            <Link to="/shop">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-primary-500 to-secondary-500 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Start Shopping
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-cream-50 via-white to-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">Shopping Cart</h1>
          <p className="text-gray-600">
            {items.length} item{items.length !== 1 ? "s" : ""} in your cart
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-2 space-y-4"
          >
            <AnimatePresence>
              {items.map((item) => (
                <motion.div
                  key={item._id}
                  variants={itemVariants}
                  layout
                  exit={{ opacity: 0, x: -100, transition: { duration: 0.3 } }}
                  className="card p-6 hover:shadow-soft-lg transition-shadow duration-300"
                >
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                    {/* Image */}
                    <Link to={`/product/${item._id}`} className="flex-shrink-0">
                      <motion.img
                        whileHover={{ scale: 1.05 }}
                        src={item.images?.[0] || "https://via.placeholder.com/150"}
                        alt={item.title}
                        className="w-24 h-24 object-cover rounded-xl shadow-sm"
                      />
                    </Link>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <Link 
                        to={`/product/${item._id}`} 
                        className="text-lg font-semibold text-gray-900 hover:text-primary-600 transition-colors line-clamp-2"
                      >
                        {item.title}
                      </Link>
                      <p className="text-sm text-gray-500 mt-1 capitalize flex items-center space-x-2">
                        <span>{item.category === "cosmetics" ? "💄" : "🍯"}</span>
                        <span>{item.category}</span>
                      </p>
                      <p className="text-2xl font-bold text-gray-900 mt-2">${item.price}</p>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-4 sm:gap-6">
                      <div className="flex items-center border-2 border-gray-200 rounded-xl overflow-hidden">
                        <motion.button
                          whileHover={{ backgroundColor: "#f3f4f6" }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => updateQty(item._id, item.qty - 1)}
                          className="px-4 py-2 font-semibold text-gray-700 transition-colors"
                        >
                          −
                        </motion.button>
                        <span className="px-4 py-2 font-semibold bg-gray-50 min-w-[50px] text-center">
                          {item.qty}
                        </span>
                        <motion.button
                          whileHover={{ backgroundColor: "#f3f4f6" }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => updateQty(item._id, item.qty + 1)}
                          className="px-4 py-2 font-semibold text-gray-700 transition-colors"
                        >
                          +
                        </motion.button>
                      </div>

                      {/* Subtotal & Remove */}
                      <div className="text-right">
                        <p className="text-xl font-bold text-gray-900 mb-2 whitespace-nowrap">
                          ${(item.price * item.qty).toFixed(2)}
                        </p>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => remove(item._id)}
                          className="text-red-500 hover:text-red-600 text-sm font-medium transition-colors"
                        >
                          Remove
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="card p-6 sticky top-24 bg-gradient-to-br from-primary-50/50 via-white to-secondary-50/50">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-semibold text-gray-900">${subtotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery Fee</span>
                  <span className="font-semibold text-green-600">FREE</span>
                </div>
                <div className="border-t-2 border-gray-200 pt-4 flex justify-between text-2xl font-bold text-gray-900">
                  <span>Total</span>
                  <span className="gradient-text">${subtotal().toFixed(2)}</span>
                </div>
              </div>

              <motion.button
                onClick={() => navigate("/checkout")}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="w-full px-8 py-4 rounded-xl bg-gradient-to-r from-primary-500 to-secondary-500 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 mb-4"
              >
                Proceed to Checkout
              </motion.button>

              <Link
                to="/shop"
                className="block text-center text-gray-600 hover:text-primary-600 font-medium transition-colors"
              >
                ← Continue Shopping
              </Link>

              {/* COD Badge */}
              <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-xl">
                <div className="flex items-center space-x-2 text-green-700">
                  <span className="text-2xl">💵</span>
                  <div>
                    <p className="font-semibold text-sm">Cash on Delivery</p>
                    <p className="text-xs text-green-600">Pay when you receive</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
