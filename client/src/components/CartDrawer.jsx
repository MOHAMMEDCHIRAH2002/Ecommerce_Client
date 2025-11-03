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

  // Calculate subtotal by calling the function
  const total = subtotal();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full sm:w-[450px] bg-white shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-luxury-sand/30">
              <h2 className="luxury-heading text-2xl font-bold text-luxury-charcoal">
                Shopping Cart ({items.length})
              </h2>
              <button
                onClick={onClose}
                className="text-luxury-charcoal/60 hover:text-luxury-charcoal transition-colors"
                aria-label="Close cart"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center justify-center h-full text-center space-y-4"
                >
                  <div className="text-6xl">🛒</div>
                  <p className="text-luxury-charcoal/60 text-lg">Your cart is empty</p>
                  <button
                    onClick={onClose}
                    className="btn-secondary"
                  >
                    Continue Shopping
                  </button>
                </motion.div>
              ) : (
                <div className="space-y-4">
                  {items.map((item, index) => (
                    <motion.div
                      key={item._id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-luxury-beige/30 rounded-xl p-4 space-y-3"
                    >
                      <div className="flex gap-4">
                        {/* Product Image Placeholder */}
                        <div className="w-20 h-20 bg-linear-to-br from-primary-200 to-secondary-200 rounded-lg flex items-center justify-center shrink-0">
                          <span className="text-3xl">
                            {item.category === "cosmetics" ? "💄" : "🍯"}
                          </span>
                        </div>

                        {/* Product Info */}
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-luxury-charcoal truncate">
                            {item.name}
                          </h3>
                          <p className="text-sm text-luxury-charcoal/60 capitalize">
                            {item.category}
                          </p>
                          <p className="text-lg font-bold text-luxury-charcoal mt-1">
                            ${item.price.toFixed(2)}
                          </p>
                        </div>

                        {/* Remove Button */}
                        <button
                          onClick={() => remove(item._id)}
                          className="text-luxury-charcoal/40 hover:text-red-500 transition-colors self-start"
                          aria-label="Remove item"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>

                      {/* Quantity Selector */}
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-luxury-charcoal/60">Quantity</span>
                        <div className="flex items-center space-x-3 bg-white rounded-lg px-3 py-1.5">
                          <button
                            onClick={() => updateQty(item._id, Math.max(1, item.qty - 1))}
                            className="text-luxury-charcoal/60 hover:text-luxury-charcoal transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                            </svg>
                          </button>
                          <span className="font-semibold text-luxury-charcoal w-8 text-center">
                            {item.qty}
                          </span>
                          <button
                            onClick={() => updateQty(item._id, item.qty + 1)}
                            className="text-luxury-charcoal/60 hover:text-luxury-charcoal transition-colors"
                            aria-label="Increase quantity"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-luxury-sand/30 p-6 space-y-4">
                {/* Subtotal */}
                <div className="flex items-center justify-between text-lg">
                  <span className="text-luxury-charcoal/70">Subtotal</span>
                  <span className="font-bold text-luxury-charcoal text-2xl">
                    ${total.toFixed(2)}
                  </span>
                </div>

                <p className="text-sm text-luxury-charcoal/60 text-center">
                  Shipping calculated at checkout
                </p>

                {/* Checkout Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleCheckout}
                  className="w-full btn-primary text-lg"
                >
                  Proceed to Checkout
                </motion.button>

                {/* Continue Shopping */}
                <button
                  onClick={onClose}
                  className="w-full text-luxury-charcoal/70 hover:text-luxury-charcoal font-medium transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
