import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../store/cartStore";

const API_BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace('/api', '');

export default function Cart() {
  const { items, remove, updateQty, subtotal } = useCart();
  const navigate = useNavigate();

  /* ── Empty state ──────────────────────────────────────── */
  if (items.length === 0) {
    return (
      <div
        className="min-h-screen flex items-center justify-center px-6"
        style={{ backgroundColor: "var(--bg-primary)", paddingTop: 60 }}
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-sm"
        >
          <div
            className="mx-auto mb-8 flex items-center justify-center"
            style={{ width: 96, height: 96, borderRadius: "50%", backgroundColor: "var(--green-mist)" }}
          >
            <svg width="40" height="40" fill="none" stroke="var(--green-light)" strokeWidth="1.2" viewBox="0 0 24 24">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 01-8 0"/>
            </svg>
          </div>
          <h2
            className="mb-3"
            style={{ fontFamily: "var(--font-display)", fontSize: "1.8rem", fontWeight: 400, color: "var(--text-dark)" }}
          >
            Your bag is empty
          </h2>
          <p
            className="mb-8"
            style={{ fontFamily: "var(--font-body)", fontSize: "15px", fontWeight: 300, color: "var(--text-muted)", lineHeight: 1.7 }}
          >
            Discover our natural cosmetics and organic food products — something for every ritual.
          </p>
          <Link to="/shop">
            <motion.button
              className="btn-organic"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
            >
              Explore Products
            </motion.button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div
      style={{ backgroundColor: "var(--bg-primary)", minHeight: "100vh", paddingTop: 60 }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mb-12"
        >
          <span className="section-label">Review your selection</span>
          <h1
            style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem,3.5vw,2.5rem)", fontWeight: 400, color: "var(--text-dark)", lineHeight: 1.1 }}
          >
            Shopping Bag
          </h1>
          <p
            className="mt-2"
            style={{ fontFamily: "var(--font-body)", fontSize: "14px", fontWeight: 300, color: "var(--text-muted)" }}
          >
            {items.length} {items.length === 1 ? "item" : "items"}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_360px] gap-10 items-start">

          {/* ── CART ITEMS ────────────────────────── */}
          <div>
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
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                    transition={{ delay: idx * 0.06, duration: 0.4 }}
                    className="flex gap-5 sm:gap-6 py-7"
                    style={{ borderBottom: "1px solid var(--border-soft)" }}
                  >
                    {/* Thumbnail */}
                    <Link to={`/product/${item._id}`} className="shrink-0">
                      <div
                        className="overflow-hidden"
                        style={{ width: 96, height: 112, borderRadius: 14, backgroundColor: "var(--bg-soft-green)" }}
                      >
                        {imageUrl ? (
                          <motion.img
                            src={imageUrl}
                            alt={item.title}
                            className="w-full h-full object-cover"
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.35 }}
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center opacity-30">
                            <svg width="28" height="32" viewBox="0 0 22 26" fill="var(--green-primary)">
                              <path d="M11 2C11 2 3 6 3 14C3 18.4183 6.58172 22 11 22C15.4183 22 19 18.4183 19 14C19 6 11 2 11 2Z"/>
                            </svg>
                          </div>
                        )}
                      </div>
                    </Link>

                    {/* Details */}
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <Link
                            to={`/product/${item._id}`}
                            style={{ fontFamily: "var(--font-body)", fontSize: "15px", fontWeight: 400, color: "var(--text-dark)", textDecoration: "none" }}
                          >
                            {item.title}
                          </Link>
                          <p className="mt-0.5 capitalize" style={{ fontFamily: "var(--font-label)", fontSize: "10px", letterSpacing: "0.1em", color: "var(--stone)" }}>
                            {item.category}
                          </p>
                          <p
                            className="mt-2"
                            style={{ fontFamily: "var(--font-body)", fontSize: "16px", fontWeight: 500, color: "var(--green-primary)" }}
                          >
                            ${item.price}
                          </p>
                        </div>

                        {/* Remove */}
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => remove(item._id)}
                          className="shrink-0 flex items-center justify-center transition-colors duration-200"
                          style={{ width: 28, height: 28, borderRadius: "50%", border: "1px solid var(--border-soft)", color: "var(--stone)", background: "none", cursor: "pointer" }}
                          aria-label="Remove item"
                          onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#ef4444"; e.currentTarget.style.color = "#ef4444"; }}
                          onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border-soft)"; e.currentTarget.style.color = "var(--stone)"; }}
                        >
                          <svg width="11" height="11" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
                          </svg>
                        </motion.button>
                      </div>

                      <div className="flex items-center justify-between mt-4">
                        {/* Qty controls */}
                        <div
                          className="flex items-center"
                          style={{ border: "1px solid var(--border-soft)", borderRadius: 100 }}
                        >
                          <motion.button
                            whileTap={{ scale: 0.85 }}
                            onClick={() => updateQty(item._id, item.qty - 1)}
                            style={{ width: 32, height: 32, borderRadius: "50%", border: "none", background: "none", fontSize: "16px", color: "var(--stone)", cursor: "pointer", lineHeight: 1 }}
                          >−</motion.button>
                          <span style={{ width: 32, textAlign: "center", fontFamily: "var(--font-body)", fontSize: "14px", fontWeight: 500, color: "var(--text-dark)" }}>
                            {item.qty}
                          </span>
                          <motion.button
                            whileTap={{ scale: 0.85 }}
                            onClick={() => updateQty(item._id, item.qty + 1)}
                            style={{ width: 32, height: 32, borderRadius: "50%", border: "none", background: "none", fontSize: "16px", color: "var(--stone)", cursor: "pointer", lineHeight: 1 }}
                          >+</motion.button>
                        </div>

                        {/* Line total */}
                        <p
                          style={{ fontFamily: "var(--font-body)", fontSize: "15px", fontWeight: 500, color: "var(--text-dark)" }}
                        >
                          ${(item.price * item.qty).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            <div className="mt-6">
              <Link to="/shop" className="btn-text" style={{ color: "var(--text-muted)", fontSize: "13px" }}>
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 16l-4-4m0 0l4-4m-4 4h18"/>
                </svg>
                Continue Shopping
              </Link>
            </div>
          </div>

          {/* ── ORDER SUMMARY ──────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.55 }}
            className="sticky top-24"
            style={{
              backgroundColor: "var(--bg-secondary)",
              borderRadius: 20,
              border: "1px solid var(--border-soft)",
              overflow: "hidden",
            }}
          >
            <div className="px-7 py-6" style={{ borderBottom: "1px solid var(--border-soft)" }}>
              <h2
                style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", fontWeight: 400, color: "var(--text-dark)" }}
              >
                Order Summary
              </h2>
            </div>

            <div className="px-7 py-6">
              {/* Line items */}
              <div className="space-y-3 mb-5">
                {items.map((item) => (
                  <div key={item._id} className="flex justify-between text-sm">
                    <span style={{ fontFamily: "var(--font-body)", fontWeight: 300, color: "var(--text-muted)" }} className="line-clamp-1 flex-1 pr-2">
                      {item.title} <span style={{ color: "var(--text-light)" }}>×{item.qty}</span>
                    </span>
                    <span style={{ fontFamily: "var(--font-body)", fontWeight: 500, color: "var(--text-dark)", flexShrink: 0 }}>
                      ${(item.price * item.qty).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-4" style={{ borderTop: "1px solid var(--border-soft)" }}>
                <div className="flex justify-between mb-3">
                  <span style={{ fontFamily: "var(--font-body)", fontSize: "14px", fontWeight: 300, color: "var(--text-muted)" }}>Subtotal</span>
                  <span style={{ fontFamily: "var(--font-body)", fontSize: "14px", fontWeight: 500, color: "var(--text-dark)" }}>${subtotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between mb-6">
                  <span style={{ fontFamily: "var(--font-body)", fontSize: "14px", fontWeight: 300, color: "var(--text-muted)" }}>Delivery</span>
                  <span style={{ fontFamily: "var(--font-body)", fontSize: "14px", fontWeight: 500, color: "var(--green-primary)" }}>Free</span>
                </div>
                <div className="flex justify-between mb-7 pt-4" style={{ borderTop: "1.5px solid var(--border-medium)" }}>
                  <span style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", fontWeight: 400, color: "var(--text-dark)" }}>Total</span>
                  <span style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", fontWeight: 500, color: "var(--green-primary)" }}>
                    ${subtotal().toFixed(2)}
                  </span>
                </div>

                <motion.button
                  onClick={() => navigate("/checkout")}
                  className="btn-organic w-full"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                >
                  Proceed to Checkout
                </motion.button>

                {/* COD badge */}
                <div
                  className="mt-4 flex items-center gap-2.5 px-4 py-3"
                  style={{ backgroundColor: "var(--green-mist)", borderRadius: 10 }}
                >
                  <svg width="14" height="14" fill="none" stroke="var(--green-primary)" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"/>
                  </svg>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: "12px", fontWeight: 400, color: "var(--green-primary)" }}>
                    Cash on Delivery — pay when you receive
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
