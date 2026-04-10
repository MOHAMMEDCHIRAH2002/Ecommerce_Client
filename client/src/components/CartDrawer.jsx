import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../store/cartStore";

const API_BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace("/api", "");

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
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/35 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full flex-col bg-[rgba(255,250,245,0.96)] shadow-2xl sm:w-[470px]"
          >
            <div className="flex items-center justify-between border-b border-[rgba(83,57,41,0.08)] px-6 py-6 sm:px-8">
              <div>
                <h2 className="luxury-heading text-3xl text-[var(--text)]">Shopping Cart</h2>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  {items.length} {items.length === 1 ? "item" : "items"}
                </p>
              </div>
              <motion.button
                whileHover={{ scale: 1.06, rotate: 90 }}
                whileTap={{ scale: 0.94 }}
                onClick={onClose}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(83,57,41,0.12)] bg-white text-[var(--text)]"
                aria-label="Close cart"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </motion.button>
            </div>

            <div className="custom-scrollbar flex-1 overflow-y-auto px-5 py-5 sm:px-6">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center px-6 text-center">
                  <div className="text-7xl opacity-20">🛒</div>
                  <p className="luxury-heading mt-5 text-3xl text-[var(--text)]">Your cart is empty</p>
                  <p className="mt-3 max-w-xs text-sm leading-7 text-[var(--muted)]">
                    Add something beautiful from the collection to get started.
                  </p>
                  <button onClick={onClose} className="lux-button mt-6">
                    Start shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item, index) => {
                    const imageUrl = item.images?.[0]
                      ? item.images[0].startsWith("/uploads/")
                        ? `${API_BASE_URL}${item.images[0]}`
                        : item.images[0]
                      : null;

                    return (
                      <motion.div
                        key={item._id}
                        initial={{ opacity: 0, x: 28 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 28 }}
                        transition={{ delay: index * 0.05, duration: 0.28 }}
                        className="rounded-[24px] border border-[rgba(83,57,41,0.08)] bg-[rgba(255,248,240,0.9)] p-4 shadow-[0_14px_30px_rgba(83,57,41,0.06)]"
                      >
                        <div className="flex gap-4">
                          <div className="h-24 w-24 shrink-0 overflow-hidden rounded-[18px] bg-[linear-gradient(180deg,#f5e8db_0%,#eed9c7_100%)]">
                            {imageUrl ? (
                              <img
                                src={imageUrl}
                                alt={item.title || item.name}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <div className="flex h-full items-center justify-center text-4xl">
                                {item.category === "cosmetics" ? "💄" : "🍵"}
                              </div>
                            )}
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <h3 className="truncate text-base font-semibold text-[var(--text)]">
                                  {item.title || item.name}
                                </h3>
                                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                                  {item.category}
                                </p>
                              </div>
                              <button
                                onClick={() => remove(item._id)}
                                className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-strong)]"
                              >
                                Remove
                              </button>
                            </div>

                            <div className="mt-4 flex items-end justify-between gap-3">
                              <p className="text-xl font-bold text-[var(--accent-strong)]">
                                ${Number(item.price).toFixed(2)}
                              </p>
                              <div className="flex items-center gap-2 rounded-full border border-[rgba(83,57,41,0.12)] bg-white px-2 py-1">
                                <button
                                  onClick={() => updateQty(item._id, Math.max(1, item.qty - 1))}
                                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--text)]"
                                  aria-label="Decrease quantity"
                                >
                                  -
                                </button>
                                <span className="inline-flex min-w-8 justify-center text-sm font-semibold text-[var(--text)]">
                                  {item.qty}
                                </span>
                                <button
                                  onClick={() => updateQty(item._id, item.qty + 1)}
                                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--text)]"
                                  aria-label="Increase quantity"
                                >
                                  +
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </div>

            {items.length > 0 && (
              <motion.div
                initial={{ y: 36, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="border-t border-[rgba(83,57,41,0.08)] bg-[rgba(248,240,231,0.82)] px-6 py-6 sm:px-8"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-[var(--muted)]">Subtotal</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
                      Shipping at checkout
                    </p>
                  </div>
                  <p className="luxury-heading text-4xl text-[var(--text)]">${total.toFixed(2)}</p>
                </div>

                <button onClick={handleCheckout} className="lux-button mt-5 w-full">
                  Proceed to checkout
                </button>
                <button
                  onClick={onClose}
                  className="mt-3 w-full text-sm font-semibold text-[var(--muted)] transition-colors duration-200 hover:text-[var(--text)]"
                >
                  Continue shopping
                </button>
              </motion.div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
