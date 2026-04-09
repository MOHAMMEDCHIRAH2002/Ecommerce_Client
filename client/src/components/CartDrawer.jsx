import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../store/cartStore";

const API_BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace('/api', '');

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
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 z-50"
            style={{ backgroundColor: "rgba(30,40,32,0.45)", backdropFilter: "blur(4px)" }}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
            className="fixed right-0 top-0 h-full z-50 flex flex-col"
            style={{
              width: "min(100vw, 420px)",
              backgroundColor: "var(--bg-warm-white)",
              boxShadow: "-8px 0 48px rgba(30,40,32,0.12)",
            }}
          >
            {/* ── HEADER ─────────────────────────────── */}
            <div
              className="flex items-center justify-between px-7 py-5 shrink-0"
              style={{ borderBottom: "1px solid var(--border-soft)" }}
            >
              <div>
                <h2
                  style={{ fontFamily: "var(--font-display)", fontSize: "1.35rem", fontWeight: 400, color: "var(--text-dark)" }}
                >
                  Your Bag
                </h2>
                <p
                  style={{ fontFamily: "var(--font-body)", fontSize: "12px", fontWeight: 300, color: "var(--text-muted)", marginTop: 2 }}
                >
                  {items.length} {items.length === 1 ? "item" : "items"}
                </p>
              </div>

              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={onClose}
                className="flex items-center justify-center"
                style={{ width: 36, height: 36, borderRadius: "50%", border: "1px solid var(--border-soft)", color: "var(--stone)", backgroundColor: "transparent", cursor: "pointer" }}
                aria-label="Close cart"
              >
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
                </svg>
              </motion.button>
            </div>

            {/* ── ITEMS ──────────────────────────────── */}
            <div className="flex-1 overflow-y-auto custom-scrollbar px-6 py-5">
              {items.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="h-full flex flex-col items-center justify-center text-center px-6"
                >
                  {/* Leaf illustration */}
                  <div
                    className="mb-6 flex items-center justify-center"
                    style={{ width: 72, height: 72, borderRadius: "50%", backgroundColor: "var(--green-mist)" }}
                  >
                    <svg width="30" height="30" viewBox="0 0 22 26" fill="none">
                      <path d="M11 2C11 2 3 6 3 14C3 18.4183 6.58172 22 11 22C15.4183 22 19 18.4183 19 14C19 6 11 2 11 2Z" fill="var(--green-pale)"/>
                      <path d="M11 22L11 25" stroke="var(--green-pale)" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <p style={{ fontFamily: "var(--font-display)", fontSize: "1.25rem", fontWeight: 400, color: "var(--text-dark)", marginBottom: 8 }}>
                    Your bag is empty
                  </p>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: "14px", fontWeight: 300, color: "var(--text-muted)", lineHeight: 1.7, marginBottom: 24 }}>
                    Explore our collection and add the products you love.
                  </p>
                  <button onClick={onClose} className="btn-organic" style={{ fontSize: "12px" }}>
                    Start Shopping
                  </button>
                </motion.div>
              ) : (
                <div className="space-y-4">
                  <AnimatePresence>
                    {items.map((item, idx) => {
                      const imageUrl = item.images?.[0]
                        ? item.images[0].startsWith('/uploads/')
                          ? `${API_BASE_URL}${item.images[0]}`
                          : item.images[0]
                        : null;

                      return (
                        <motion.div
                          key={item._id}
                          layout
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                          transition={{ delay: idx * 0.05, duration: 0.32 }}
                          className="flex gap-4 py-4"
                          style={{ borderBottom: "1px solid var(--border-soft)" }}
                        >
                          {/* Thumbnail */}
                          <div
                            className="shrink-0 overflow-hidden"
                            style={{
                              width: 72, height: 72,
                              borderRadius: 12,
                              backgroundColor: "var(--bg-soft-green)",
                            }}
                          >
                            {imageUrl ? (
                              <img src={imageUrl} alt={item.name} className="w-full h-full object-cover"/>
                            ) : (
                              <div className="w-full h-full flex items-center justify-center" style={{ opacity: 0.3 }}>
                                <svg width="24" height="24" viewBox="0 0 22 26" fill="var(--green-primary)">
                                  <path d="M11 2C11 2 3 6 3 14C3 18.4183 6.58172 22 11 22C15.4183 22 19 18.4183 19 14C19 6 11 2 11 2Z"/>
                                </svg>
                              </div>
                            )}
                          </div>

                          {/* Info */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <p
                                className="line-clamp-2"
                                style={{ fontFamily: "var(--font-body)", fontSize: "14px", fontWeight: 400, color: "var(--text-dark)", lineHeight: 1.4 }}
                              >
                                {item.name}
                              </p>
                              {/* Remove */}
                              <button
                                onClick={() => remove(item._id)}
                                className="shrink-0 transition-colors duration-200"
                                style={{ color: "var(--text-light)", cursor: "pointer", background: "none", border: "none", padding: "2px" }}
                                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
                                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-light)")}
                                aria-label="Remove item"
                              >
                                <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
                                </svg>
                              </button>
                            </div>

                            <p
                              className="mt-1"
                              style={{ fontFamily: "var(--font-body)", fontSize: "15px", fontWeight: 500, color: "var(--green-primary)" }}
                            >
                              ${item.price.toFixed(2)}
                            </p>

                            {/* Qty */}
                            <div className="mt-2.5 flex items-center" style={{ border: "1px solid var(--border-soft)", borderRadius: 100, width: "fit-content" }}>
                              <button
                                onClick={() => updateQty(item._id, Math.max(1, item.qty - 1))}
                                className="flex items-center justify-center transition-colors"
                                style={{ width: 28, height: 28, borderRadius: "50%", color: "var(--stone)", cursor: "pointer", background: "none", border: "none", fontSize: "18px", lineHeight: 1 }}
                                aria-label="Decrease quantity"
                              >
                                −
                              </button>
                              <span style={{ width: 28, textAlign: "center", fontFamily: "var(--font-body)", fontSize: "13px", fontWeight: 500, color: "var(--text-dark)" }}>
                                {item.qty}
                              </span>
                              <button
                                onClick={() => updateQty(item._id, item.qty + 1)}
                                className="flex items-center justify-center transition-colors"
                                style={{ width: 28, height: 28, borderRadius: "50%", color: "var(--stone)", cursor: "pointer", background: "none", border: "none", fontSize: "18px", lineHeight: 1 }}
                                aria-label="Increase quantity"
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* ── FOOTER ─────────────────────────────── */}
            {items.length > 0 && (
              <motion.div
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.15 }}
                className="shrink-0 px-6 py-5"
                style={{ borderTop: "1px solid var(--border-soft)", backgroundColor: "var(--bg-secondary)" }}
              >
                {/* Subtotal */}
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <p style={{ fontFamily: "var(--font-label)", fontSize: "10px", letterSpacing: "0.12em", color: "var(--text-muted)", textTransform: "uppercase" }}>
                      Subtotal
                    </p>
                    <p style={{ fontFamily: "var(--font-body)", fontSize: "11px", fontWeight: 300, color: "var(--text-light)", marginTop: 2 }}>
                      Shipping calculated at checkout
                    </p>
                  </div>
                  <p style={{ fontFamily: "var(--font-display)", fontSize: "1.6rem", fontWeight: 500, color: "var(--text-dark)", lineHeight: 1 }}>
                    ${total.toFixed(2)}
                  </p>
                </div>

                {/* COD note */}
                <div
                  className="flex items-center gap-2.5 mb-5 px-3.5 py-2.5"
                  style={{ backgroundColor: "var(--green-mist)", borderRadius: 10 }}
                >
                  <svg width="14" height="14" fill="none" stroke="var(--green-primary)" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"/>
                  </svg>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: "12px", fontWeight: 400, color: "var(--green-primary)" }}>
                    Cash on Delivery — pay when you receive
                  </p>
                </div>

                {/* Checkout button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleCheckout}
                  className="btn-organic w-full"
                  style={{ fontSize: "13px" }}
                >
                  Proceed to Checkout
                </motion.button>

                <button
                  onClick={onClose}
                  className="w-full mt-3 py-2 text-center transition-colors duration-200"
                  style={{ fontFamily: "var(--font-label)", fontSize: "11px", letterSpacing: "0.1em", color: "var(--text-muted)", textTransform: "uppercase", background: "none", border: "none", cursor: "pointer" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-body)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
                >
                  Continue Shopping
                </button>
              </motion.div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
