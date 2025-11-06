import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../store/cartStore";

export default function CartDrawer({ isOpen, onClose }) {
  const { items, remove, updateQty, subtotal } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    onClose();
    navigate("/checkout");
  };

  const total = subtotal();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop with Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            onClick={onClose}
            className="fixed inset-0 bg-luxury-charcoal/50 backdrop-blur-md z-50"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full sm:w-[480px] bg-white shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="relative flex items-center justify-between px-8 py-6 border-b border-luxury-sand/20 bg-luxury-beige/30">
              <div>
                <h2 className="luxury-heading text-2xl md:text-3xl font-bold text-luxury-charcoal">
                  Shopping Cart
                </h2>
                <p className="text-sm text-luxury-charcoal/60 mt-1">
                  {items.length} {items.length === 1 ? "item" : "items"}
                </p>
              </div>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-luxury-charcoal/10 hover:bg-luxury-charcoal/20 flex items-center justify-center transition-colors duration-200"
                aria-label="Close cart"
              >
                <svg className="w-5 h-5 text-luxury-charcoal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </motion.button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto px-6 py-6 custom-scrollbar">
              {items.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="flex flex-col items-center justify-center h-full text-center space-y-6 px-6"
                >
                  <motion.div
                    animate={{ 
                      y: [0, -10, 0],
                      rotate: [0, 5, -5, 0]
                    }}
                    transition={{ 
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="text-7xl opacity-20"
                  >
                    🛒
                  </motion.div>
                  <div className="space-y-3">
                    <p className="luxury-heading text-2xl text-luxury-charcoal/80">Your cart is empty</p>
                    <p className="text-luxury-charcoal/50 text-sm max-w-xs">
                      Discover our collection and add items to get started
                    </p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onClose}
                    className="btn-primary mt-4"
                  >
                    Start Shopping
                  </motion.button>
                </motion.div>
              ) : (
                <div className="space-y-4">
                  {items.map((item, index) => (
                    <motion.div
                      key={item._id}
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 50 }}
                      transition={{ delay: index * 0.05, duration: 0.3 }}
                      className="group relative bg-luxury-beige/40 hover:bg-luxury-beige/70 rounded-2xl p-5 transition-all duration-300 border border-transparent hover:border-luxury-sand/40"
                    >
                      <div className="flex gap-5">
                        {/* Product Image Placeholder */}
                        <div className="relative w-24 h-24 bg-linear-to-br from-primary-100 to-secondary-100 rounded-xl flex items-center justify-center shrink-0 overflow-hidden">
                          <span className="text-4xl">
                            {item.category === "cosmetics" ? "💄" : "🍯"}
                          </span>
                          {/* Subtle gradient overlay */}
                          <div className="absolute inset-0 bg-linear-to-t from-black/5 to-transparent"></div>
                        </div>

                        {/* Product Info */}
                        <div className="flex-1 min-w-0 space-y-2">
                          <h3 className="font-semibold text-luxury-charcoal text-lg truncate pr-8">
                            {item.name}
                          </h3>
                          <p className="text-sm text-luxury-charcoal/50 capitalize tracking-wide">
                            {item.category}
                          </p>
                          <p className="text-xl font-bold text-luxury-charcoal">
                            ${item.price.toFixed(2)}
                          </p>
                        </div>

                        {/* Remove Button */}
                        <motion.button
                          whileHover={{ scale: 1.1, rotate: 90 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => remove(item._id)}
                          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white hover:bg-red-50 flex items-center justify-center text-luxury-charcoal/40 hover:text-red-500 transition-all duration-200 shadow-sm"
                          aria-label="Remove item"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </motion.button>
                      </div>

                      {/* Quantity Selector */}
                      <div className="flex items-center justify-between mt-4 pt-4 border-t border-luxury-sand/30">
                        <span className="text-sm font-medium text-luxury-charcoal/60">Quantity</span>
                        <div className="flex items-center space-x-1 bg-white rounded-xl px-2 py-1.5 shadow-sm border border-luxury-sand/20">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => updateQty(item._id, Math.max(1, item.qty - 1))}
                            className="w-8 h-8 rounded-lg hover:bg-luxury-beige flex items-center justify-center text-luxury-charcoal/70 hover:text-luxury-charcoal transition-all duration-200"
                            aria-label="Decrease quantity"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M20 12H4" />
                            </svg>
                          </motion.button>
                          <span className="font-bold text-luxury-charcoal w-10 text-center text-lg">
                            {item.qty}
                          </span>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => updateQty(item._id, item.qty + 1)}
                            className="w-8 h-8 rounded-lg hover:bg-luxury-beige flex items-center justify-center text-luxury-charcoal/70 hover:text-luxury-charcoal transition-all duration-200"
                            aria-label="Increase quantity"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                            </svg>
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer - Checkout Section */}
            {items.length > 0 && (
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="border-t border-luxury-sand/30 px-8 py-6 space-y-5 bg-luxury-beige/30"
              >
                {/* Subtotal */}
                <div className="flex items-center justify-between pb-4 border-b border-luxury-sand/20">
                  <div>
                    <p className="text-sm text-luxury-charcoal/60 mb-1">Subtotal</p>
                    <p className="text-xs text-luxury-charcoal/50">Shipping calculated at checkout</p>
                  </div>
                  <div className="text-right">
                    <p className="luxury-heading text-3xl font-bold text-luxury-charcoal">
                      ${total.toFixed(2)}
                    </p>
                  </div>
                </div>

                {/* Checkout Button */}
                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleCheckout}
                  className="w-full btn-primary text-lg py-4 rounded-xl shadow-xl group relative overflow-hidden"
                >
                  <span className="relative z-10 flex items-center justify-center space-x-2">
                    <span>Proceed to Checkout</span>
                    <motion.svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      animate={{ x: [0, 5, 0] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </motion.svg>
                  </span>
                </motion.button>

                {/* Continue Shopping Link */}
                <button
                  onClick={onClose}
                  className="w-full text-luxury-charcoal/70 hover:text-luxury-charcoal font-medium transition-colors text-sm py-2"
                >
                  ← Continue Shopping
                </button>
              </motion.div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
