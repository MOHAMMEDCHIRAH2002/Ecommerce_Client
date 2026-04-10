import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "../store/cartStore";

const API_BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace('/api', '');

function imgSrc(img) {
  if (!img) return null;
  return img.startsWith('/uploads/') ? `${API_BASE_URL}${img}` : img;
}

/* ── Empty State ─────────────────────────────────────────── */
function EmptyCart({ onClose }) {
  return (
    <div className="page-shell" style={{ minHeight: "70vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="luxury-card text-center"
        style={{ maxWidth: 480, width: "100%", padding: "3rem 2.5rem" }}
      >
        <div
          className="mx-auto mb-6 flex items-center justify-center"
          style={{
            width: 88, height: 88, borderRadius: "50%",
            background: "linear-gradient(135deg, rgba(219,140,69,0.12), rgba(201,111,45,0.08))",
            border: "1px solid rgba(219,140,69,0.18)",
          }}
        >
          <ShoppingBag className="h-9 w-9" style={{ color: "var(--accent-strong)" }} />
        </div>
        <h2 className="luxury-heading mb-3" style={{ fontSize: "2.2rem", color: "var(--text)" }}>
          Your bag is empty
        </h2>
        <p className="text-base leading-7 mb-8" style={{ color: "var(--muted)" }}>
          Explore our botanical cosmetics, coffee, and tea collection to start your ritual.
        </p>
        <Link to="/shop" className="lux-button">
          Start Shopping
          <ArrowRight className="h-4 w-4" />
        </Link>
      </motion.div>
    </div>
  );
}

export default function Cart() {
  const { items, remove, updateQty, subtotal } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) return <EmptyCart />;

  const total = subtotal();

  return (
    <div className="page-shell">
      {/* ── PAGE HEADER ─────────────────────────── */}
      <div className="page-header">
        <div className="page-container">
          <span className="section-eyebrow block mb-3">Your Order</span>
          <h1
            className="luxury-heading"
            style={{ fontSize: "clamp(2rem,4vw,3rem)", color: "var(--text)" }}
          >
            Shopping Bag
          </h1>
          <p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>
            {items.length} {items.length === 1 ? "item" : "items"} in your bag
          </p>
        </div>
      </div>

      <div className="page-container" style={{ paddingBlock: "clamp(2.5rem,5vw,4rem)" }}>
        <div className="grid gap-8 lg:grid-cols-[1fr_380px] items-start">

          {/* ── CART ITEMS ────────────────────────── */}
          <div>
            <AnimatePresence>
              {items.map((item, idx) => {
                const image = imgSrc(item.images?.[0]);

                return (
                  <motion.div
                    key={item._id}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, height: 0, marginBottom: 0, overflow: "hidden" }}
                    transition={{ delay: idx * 0.06, duration: 0.38 }}
                    className="flex gap-5 sm:gap-6 py-7"
                    style={{ borderBottom: "1px solid rgba(83,57,41,0.08)" }}
                  >
                    {/* Thumbnail */}
                    <Link to={`/product/${item._id}`} className="shrink-0">
                      <motion.div
                        whileHover={{ scale: 1.04 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                        style={{
                          width: 100, height: 116,
                          borderRadius: 18,
                          background: "linear-gradient(180deg,#f5e8d8 0%,#eddacc 100%)",
                          border: "1px solid rgba(83,57,41,0.08)",
                          boxShadow: "0 8px 24px rgba(83,57,41,0.08)",
                        }}
                      >
                        {image ? (
                          <img src={image} alt={item.title} className="w-full h-full object-cover"/>
                        ) : (
                          <div className="w-full h-full flex items-center justify-center" style={{ fontSize: "2rem", opacity: 0.3 }}>
                            {item.category === "cosmetics" ? "✦" : "◈"}
                          </div>
                        )}
                      </motion.div>
                    </Link>

                    {/* Details */}
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <Link
                            to={`/product/${item._id}`}
                            className="text-base font-semibold block truncate"
                            style={{ color: "var(--text)", textDecoration: "none" }}
                          >
                            {item.title}
                          </Link>
                          <span className="tag-pill mt-2 inline-block" style={{ textTransform: "capitalize" }}>
                            {item.category}
                          </span>
                        </div>

                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => remove(item._id)}
                          className="shrink-0 flex items-center justify-center rounded-full transition-all duration-200"
                          style={{
                            width: 32, height: 32,
                            border: "1px solid rgba(83,57,41,0.12)",
                            background: "rgba(255,252,248,0.9)",
                            cursor: "pointer",
                            color: "var(--muted)",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = "rgba(201,111,45,0.35)";
                            e.currentTarget.style.color = "var(--accent-strong)";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.borderColor = "rgba(83,57,41,0.12)";
                            e.currentTarget.style.color = "var(--muted)";
                          }}
                          aria-label="Remove item"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </motion.button>
                      </div>

                      <div className="flex items-center justify-between mt-4">
                        {/* Qty control */}
                        <div className="qty-control">
                          <button
                            className="qty-btn"
                            onClick={() => updateQty(item._id, item.qty - 1)}
                            aria-label="Decrease"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="qty-val">{item.qty}</span>
                          <button
                            className="qty-btn"
                            onClick={() => updateQty(item._id, item.qty + 1)}
                            aria-label="Increase"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        {/* Line total */}
                        <p
                          className="luxury-heading"
                          style={{ fontSize: "1.2rem", color: "var(--accent-strong)" }}
                        >
                          ${(item.price * item.qty).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {/* Continue shopping */}
            <div className="mt-8">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 text-sm font-semibold transition-colors duration-200"
                style={{ color: "var(--muted)" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent-strong)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
              >
                <ArrowLeft className="h-4 w-4" />
                Continue Shopping
              </Link>
            </div>
          </div>

          {/* ── ORDER SUMMARY ──────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.55 }}
            className="sticky top-28"
          >
            <div
              className="luxury-card"
              style={{ padding: "1.75rem" }}
            >
              <h2 className="luxury-heading mb-6" style={{ fontSize: "1.5rem", color: "var(--text)" }}>
                Order Summary
              </h2>

              {/* Items summary */}
              <div className="space-y-3 mb-5">
                {items.map((item) => (
                  <div key={item._id} className="flex justify-between items-start gap-2">
                    <span className="text-sm leading-6 flex-1 min-w-0 truncate" style={{ color: "var(--muted)" }}>
                      {item.title} <span style={{ opacity: 0.6 }}>×{item.qty}</span>
                    </span>
                    <span className="text-sm font-semibold shrink-0" style={{ color: "var(--text)" }}>
                      ${(item.price * item.qty).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="section-divider my-5" />

              {/* Totals */}
              <div className="space-y-3 mb-5">
                <div className="flex justify-between">
                  <span className="text-sm" style={{ color: "var(--muted)" }}>Subtotal</span>
                  <span className="text-sm font-semibold" style={{ color: "var(--text)" }}>
                    ${total.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm" style={{ color: "var(--muted)" }}>Delivery</span>
                  <span className="text-sm font-bold" style={{ color: "#5a7a42" }}>Free</span>
                </div>
              </div>

              <div className="section-divider mb-5" />

              <div className="flex justify-between items-baseline mb-7">
                <span className="font-semibold" style={{ color: "var(--text)" }}>Total</span>
                <span
                  className="luxury-heading"
                  style={{ fontSize: "1.75rem", color: "var(--accent-strong)" }}
                >
                  ${total.toFixed(2)}
                </span>
              </div>

              <motion.button
                onClick={() => navigate("/checkout")}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="lux-button w-full"
                style={{ justifyContent: "center" }}
              >
                Proceed to Checkout
                <ArrowRight className="h-4 w-4" />
              </motion.button>

              {/* COD badge */}
              <div
                className="flex items-center gap-3 mt-5 px-4 py-3"
                style={{
                  background: "rgba(219,140,69,0.07)",
                  borderRadius: 14,
                  border: "1px solid rgba(219,140,69,0.15)",
                }}
              >
                <svg width="16" height="16" fill="none" stroke="var(--accent-strong)" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"/>
                </svg>
                <p className="text-xs font-semibold" style={{ color: "var(--accent-strong)" }}>
                  Cash on Delivery — pay when your order arrives
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
