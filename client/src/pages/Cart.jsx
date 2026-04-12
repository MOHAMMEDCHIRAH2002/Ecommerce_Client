import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../store/cartStore";

const API_BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace("/api", "");

function getImageUrl(img) {
  if (!img) return null;
  return img.startsWith("/uploads/") ? `${API_BASE_URL}${img}` : img;
}

export default function Cart() {
  const { items, remove, updateQty, subtotal } = useCart();
  const navigate = useNavigate();
  const total = subtotal();
  const freeDelivery = total >= 50;

  /* ── Empty state ── */
  if (items.length === 0) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ backgroundColor: "#F7F9F8", fontFamily: "'Inter','Poppins',sans-serif" }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col items-center text-center px-6 py-16 max-w-sm"
        >
          <motion.div
            animate={{ y: [0, -9, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            className="w-24 h-24 rounded-full flex items-center justify-center mb-7"
            style={{
              backgroundColor: "#EAF4EF",
              boxShadow: "0 8px 28px rgba(47,111,78,0.14)",
            }}
          >
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#2F6F4E" strokeWidth="1.5" strokeLinecap="round">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
          </motion.div>
          <h2
            className="font-bold mb-2"
            style={{ fontSize: "1.4rem", color: "#1A1A1A", letterSpacing: "-0.01em" }}
          >
            Your cart is empty
          </h2>
          <p className="mb-8 text-[14px]" style={{ color: "#6B7280", maxWidth: 260 }}>
            Explore our natural products and add something you'll love.
          </p>
          <Link to="/shop">
            <motion.button
              whileHover={{ scale: 1.03, boxShadow: "0 8px 24px rgba(47,111,78,0.32)" }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-3 rounded-full text-white font-semibold text-[13.5px]"
              style={{
                background: "linear-gradient(135deg, #2F6F4E 0%, #3A8A60 100%)",
                boxShadow: "0 4px 14px rgba(47,111,78,0.22)",
              }}
            >
              Start Shopping
            </motion.button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: "#F7F9F8", fontFamily: "'Inter','Poppins',sans-serif" }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-8"
        >
          <span
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest mb-3"
            style={{ backgroundColor: "#EAF4EF", color: "#2F6F4E" }}
          >
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
            </svg>
            Cart
          </span>
          <h1
            className="font-bold text-[#1A1A1A]"
            style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", letterSpacing: "-0.02em" }}
          >
            Shopping Cart
          </h1>
          <p className="text-[13px] mt-1" style={{ color: "#6B7280" }}>
            {items.length} item{items.length !== 1 ? "s" : ""} in your cart
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-7">

          {/* ── Cart items ── */}
          <div className="lg:col-span-2 space-y-3">
            <AnimatePresence>
              {items.map((item, idx) => {
                const imgUrl = getImageUrl(item.images?.[0]);
                return (
                  <motion.div
                    key={item._id}
                    layout
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -80, transition: { duration: 0.28 } }}
                    transition={{ duration: 0.38, delay: idx * 0.05 }}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-white border"
                    style={{
                      borderColor: "#E2E8E5",
                      boxShadow: "0 1px 4px rgba(0,0,0,0.03)",
                      transition: "box-shadow 0.25s ease, border-color 0.25s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "rgba(47,111,78,0.25)";
                      e.currentTarget.style.boxShadow = "0 4px 16px rgba(47,111,78,0.08)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "#E2E8E5";
                      e.currentTarget.style.boxShadow = "0 1px 4px rgba(0,0,0,0.03)";
                    }}
                  >
                    {/* Image */}
                    <Link to={`/product/${item._id}`} className="shrink-0">
                      <div
                        className="rounded-xl overflow-hidden"
                        style={{ width: 80, height: 80, backgroundColor: "#EAF4EF", flexShrink: 0 }}
                      >
                        {imgUrl ? (
                          <img
                            src={imgUrl}
                            alt={item.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C8D9D2" strokeWidth="1.5">
                              <rect x="3" y="3" width="18" height="18" rx="4" />
                              <circle cx="8.5" cy="8.5" r="1.5" /><path d="M21 15l-5-5L5 21" />
                            </svg>
                          </div>
                        )}
                      </div>
                    </Link>

                    {/* Title + category */}
                    <div className="flex-1 min-w-0">
                      <Link
                        to={`/product/${item._id}`}
                        className="font-semibold text-[#1A1A1A] text-[13.5px] line-clamp-2 hover:text-[#2F6F4E] transition-colors"
                      >
                        {item.title}
                      </Link>
                      <span
                        className="inline-block mt-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider"
                        style={{ backgroundColor: "#EAF4EF", color: "#2F6F4E" }}
                      >
                        {item.category}
                      </span>
                    </div>

                    {/* Right side: qty + price + remove */}
                    <div className="flex flex-col sm:flex-row items-end sm:items-center gap-3 shrink-0">
                      {/* Qty stepper */}
                      <div
                        className="flex items-center rounded-xl border overflow-hidden"
                        style={{ borderColor: "#E2E8E5" }}
                      >
                        <button
                          onClick={() => updateQty(item._id, item.qty - 1)}
                          className="px-3 py-1.5 text-[#374151] font-bold hover:bg-[#F7F9F8] transition-colors text-[15px]"
                        >
                          −
                        </button>
                        <span
                          className="px-3 text-[13px] font-semibold select-none"
                          style={{ borderLeft: "1px solid #E2E8E5", borderRight: "1px solid #E2E8E5", color: "#1A1A1A", minWidth: 36, textAlign: "center" }}
                        >
                          {item.qty}
                        </span>
                        <button
                          onClick={() => updateQty(item._id, item.qty + 1)}
                          className="px-3 py-1.5 text-[#374151] font-bold hover:bg-[#F7F9F8] transition-colors text-[15px]"
                        >
                          +
                        </button>
                      </div>

                      {/* Price + remove */}
                      <div className="text-right">
                        <p className="font-bold text-[15px]" style={{ color: "#2F6F4E" }}>
                          ${(item.price * item.qty).toFixed(2)}
                        </p>
                        <button
                          onClick={() => remove(item._id)}
                          className="mt-1 text-[11.5px] font-medium transition-colors"
                          style={{ color: "#9CA3AF" }}
                          onMouseEnter={(e) => (e.currentTarget.style.color = "#DC2626")}
                          onMouseLeave={(e) => (e.currentTarget.style.color = "#9CA3AF")}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* ── Order Summary ── */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-1"
          >
            <div
              className="rounded-2xl p-6 sticky"
              style={{
                top: 88,
                backgroundColor: "#fff",
                border: "1px solid #E2E8E5",
                boxShadow: "0 4px 24px rgba(0,0,0,0.05)",
              }}
            >
              <h2
                className="font-bold mb-5"
                style={{ fontSize: "1.05rem", color: "#1A1A1A", letterSpacing: "-0.01em" }}
              >
                Order Summary
              </h2>

              <div className="space-y-3 mb-5">
                <div className="flex justify-between text-[13px]" style={{ color: "#6B7280" }}>
                  <span>Subtotal ({items.length} item{items.length !== 1 ? "s" : ""})</span>
                  <span className="font-semibold" style={{ color: "#1A1A1A" }}>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[13px]" style={{ color: "#6B7280" }}>
                  <span>Delivery</span>
                  <span
                    className="font-semibold"
                    style={{ color: freeDelivery ? "#16A34A" : "#1A1A1A" }}
                  >
                    {freeDelivery ? "Free" : "Calculated at checkout"}
                  </span>
                </div>

                {/* Free delivery progress */}
                {!freeDelivery && (
                  <div className="pt-1">
                    <div className="flex justify-between text-[11px] mb-1.5" style={{ color: "#9CA3AF" }}>
                      <span>Add ${(50 - total).toFixed(2)} more for free delivery</span>
                    </div>
                    <div className="h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: "#EAF4EF" }}>
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: "#2F6F4E" }}
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min((total / 50) * 100, 100)}%` }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                )}

                <div
                  className="pt-3 flex justify-between font-bold"
                  style={{ borderTop: "1px solid #E2E8E5", fontSize: "1rem", color: "#1A1A1A" }}
                >
                  <span>Total</span>
                  <span style={{ color: "#2F6F4E" }}>${total.toFixed(2)}</span>
                </div>
              </div>

              {/* Checkout button */}
              <motion.button
                onClick={() => navigate("/checkout")}
                whileHover={{ scale: 1.02, boxShadow: "0 8px 24px rgba(47,111,78,0.35)" }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3.5 rounded-xl text-white font-semibold text-[13.5px] mb-3"
                style={{
                  background: "linear-gradient(135deg, #2F6F4E 0%, #3A8A60 100%)",
                  boxShadow: "0 4px 14px rgba(47,111,78,0.22)",
                }}
              >
                Proceed to Checkout
              </motion.button>

              <Link
                to="/shop"
                className="block text-center text-[13px] font-medium transition-colors"
                style={{ color: "#6B7280" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#2F6F4E")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#6B7280")}
              >
                ← Continue Shopping
              </Link>

              {/* COD badge */}
              <div
                className="mt-5 flex items-center gap-3 px-4 py-3 rounded-xl"
                style={{ backgroundColor: "#EAF4EF" }}
              >
                <span
                  className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                  style={{ backgroundColor: "rgba(47,111,78,0.12)" }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2F6F4E" strokeWidth="1.75" strokeLinecap="round">
                    <rect x="2" y="5" width="20" height="14" rx="2" />
                    <line x1="2" y1="10" x2="22" y2="10" />
                  </svg>
                </span>
                <div>
                  <p className="font-bold text-[12.5px]" style={{ color: "#1F5C38" }}>Cash on Delivery</p>
                  <p className="text-[11.5px]" style={{ color: "#4A7A5E" }}>Pay when you receive</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
