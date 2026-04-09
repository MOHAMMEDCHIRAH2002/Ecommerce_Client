import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useCart } from "../store/cartStore";
import { api } from "../app/api";
import Toast from "../components/Toast";

/* ── Floating label field ─────────────────────────────────── */
function FloatingField({ label, type = "text", name, value, onChange, required = false, as = "input", rows = 3, placeholder }) {
  const [focused, setFocused] = useState(false);
  const filled = value !== "";

  const baseStyle = {
    width: "100%",
    background: "transparent",
    border: "none",
    borderBottom: `1.5px solid ${focused ? "var(--green-primary)" : filled ? "var(--border-medium)" : "var(--border-soft)"}`,
    padding: "1.5rem 0 0.5rem",
    fontFamily: "var(--font-body)",
    fontSize: "15px",
    fontWeight: 300,
    color: "var(--text-body)",
    outline: "none",
    transition: "border-color 0.3s",
    resize: "none",
  };

  return (
    <div className="relative">
      {as === "textarea" ? (
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          rows={rows}
          placeholder={focused ? placeholder : " "}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={baseStyle}
        />
      ) : (
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          placeholder={focused ? placeholder : " "}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={baseStyle}
        />
      )}
      <label
        style={{
          position: "absolute",
          left: 0,
          top: focused || filled ? "0.3rem" : "1rem",
          fontFamily: focused || filled ? "var(--font-label)" : "var(--font-body)",
          fontSize: focused || filled ? "9px" : "14px",
          fontWeight: focused || filled ? 400 : 300,
          letterSpacing: focused || filled ? "0.1em" : 0,
          textTransform: focused || filled ? "uppercase" : "none",
          color: focused ? "var(--green-primary)" : "var(--text-light)",
          transition: "all 0.25s ease",
          pointerEvents: "none",
        }}
      >
        {label}{required && " *"}
      </label>
    </div>
  );
}

/* ── Step indicator ──────────────────────────────────────── */
function StepBar({ current }) {
  const steps = ["Bag", "Shipping", "Confirm"];
  return (
    <div className="flex items-center gap-0 mb-12">
      {steps.map((s, i) => (
        <div key={s} className="flex items-center flex-1">
          <div className="flex flex-col items-center">
            <div
              style={{
                width: 28, height: 28, borderRadius: "50%",
                border: `2px solid ${i <= current ? "var(--green-primary)" : "var(--border-soft)"}`,
                backgroundColor: i < current ? "var(--green-primary)" : "transparent",
                display: "flex", alignItems: "center", justifyContent: "center",
                transition: "all 0.3s",
              }}
            >
              {i < current ? (
                <svg width="11" height="11" fill="none" stroke="white" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/>
                </svg>
              ) : (
                <span style={{ fontFamily: "var(--font-body)", fontSize: "11px", fontWeight: 500, color: i <= current ? "var(--green-primary)" : "var(--text-light)" }}>
                  {i + 1}
                </span>
              )}
            </div>
            <span
              className="mt-1.5"
              style={{ fontFamily: "var(--font-label)", fontSize: "9px", letterSpacing: "0.1em", textTransform: "uppercase", color: i <= current ? "var(--green-primary)" : "var(--text-light)" }}
            >
              {s}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div
              className="flex-1 mx-3 mt-0 mb-5"
              style={{ height: 1, backgroundColor: i < current ? "var(--green-primary)" : "var(--border-soft)", transition: "background 0.3s" }}
            />
          )}
        </div>
      ))}
    </div>
  );
}

export default function Checkout() {
  const navigate = useNavigate();
  const { items, subtotal, clear } = useCart();
  const [loading, setLoading]   = useState(false);
  const [toast, setToast]       = useState(null);
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", address: "", city: "", notes: "" });

  if (items.length === 0) { navigate("/cart"); return null; }

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        items: items.map(({ _id, title, price, qty, category }) => ({ productId: _id, title, price, qty, category })),
        customer: { name: formData.name, phone: formData.phone, email: formData.email || undefined, address: formData.address, city: formData.city, notes: formData.notes || undefined },
        deliveryFee: 0,
      };
      const res = await api.post("/orders", payload);
      clear();
      setToast("Order placed successfully!");
      setTimeout(() => navigate(`/track/${res.data._id}`), 1500);
    } catch (err) {
      console.error("Failed to create order:", err);
      setToast("Failed to place order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const total = subtotal();

  return (
    <div style={{ backgroundColor: "var(--bg-primary)", minHeight: "100vh", paddingTop: 60 }}>
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}

      <div className="max-w-6xl mx-auto px-6 lg:px-12 py-12">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <span className="section-label">Almost there</span>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem,3.5vw,2.5rem)", fontWeight: 400, color: "var(--text-dark)" }}>
            Checkout
          </h1>
        </motion.div>

        <StepBar current={1} />

        <div className="grid lg:grid-cols-[1fr_340px] gap-10 items-start">

          {/* ── FORM ──────────────────────────────── */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="space-y-8"
          >
            {/* Personal Info */}
            <div
              className="p-8"
              style={{ backgroundColor: "var(--bg-warm-white)", borderRadius: 20, border: "1px solid var(--border-soft)" }}
            >
              <h2
                className="mb-7"
                style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", fontWeight: 400, color: "var(--text-dark)" }}
              >
                Personal Information
              </h2>
              <div className="grid md:grid-cols-2 gap-8">
                <FloatingField label="Full Name" name="name" value={formData.name} onChange={handleChange} required placeholder="Your full name"/>
                <FloatingField label="Phone Number" type="tel" name="phone" value={formData.phone} onChange={handleChange} required placeholder="+1 555 000 0000"/>
                <div className="md:col-span-2">
                  <FloatingField label="Email Address (optional)" type="email" name="email" value={formData.email} onChange={handleChange} placeholder="your@email.com"/>
                </div>
              </div>
            </div>

            {/* Delivery Address */}
            <div
              className="p-8"
              style={{ backgroundColor: "var(--bg-warm-white)", borderRadius: 20, border: "1px solid var(--border-soft)" }}
            >
              <h2
                className="mb-7"
                style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", fontWeight: 400, color: "var(--text-dark)" }}
              >
                Delivery Address
              </h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="md:col-span-2">
                  <FloatingField label="Street Address" as="textarea" rows={2} name="address" value={formData.address} onChange={handleChange} required placeholder="Full street address"/>
                </div>
                <FloatingField label="City" name="city" value={formData.city} onChange={handleChange} required placeholder="Your city"/>
                <FloatingField label="Delivery Notes (optional)" name="notes" value={formData.notes} onChange={handleChange} placeholder="Ring doorbell, leave at door…"/>
              </div>
            </div>

            {/* Payment info banner */}
            <div
              className="flex items-center gap-4 px-6 py-5"
              style={{ backgroundColor: "var(--green-mist)", borderRadius: 14, border: "1px solid var(--border-soft)" }}
            >
              <div
                className="shrink-0 flex items-center justify-center"
                style={{ width: 48, height: 48, borderRadius: "50%", backgroundColor: "rgba(61,90,71,0.1)" }}
              >
                <svg width="20" height="20" fill="none" stroke="var(--green-primary)" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"/>
                </svg>
              </div>
              <div>
                <p style={{ fontFamily: "var(--font-body)", fontSize: "14px", fontWeight: 500, color: "var(--green-primary)" }}>
                  Cash on Delivery
                </p>
                <p style={{ fontFamily: "var(--font-body)", fontSize: "13px", fontWeight: 300, color: "var(--green-medium)", marginTop: 2 }}>
                  Pay securely when your order arrives. No prepayment needed.
                </p>
              </div>
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={loading}
              className="btn-organic w-full"
              whileHover={{ scale: loading ? 1 : 1.02 }}
              whileTap={{ scale: loading ? 1 : 0.97 }}
              style={{ opacity: loading ? 0.7 : 1, cursor: loading ? "wait" : "pointer", fontSize: "13px", paddingTop: "1rem", paddingBottom: "1rem" }}
            >
              {loading ? (
                <span className="flex items-center gap-2 justify-center">
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    style={{ display: "block", width: 16, height: 16, border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "white", borderRadius: "50%" }}
                  />
                  Placing Order…
                </span>
              ) : "Place Order — Cash on Delivery"}
            </motion.button>

            {/* Trust */}
            <div className="flex items-center justify-center gap-2" style={{ color: "var(--text-light)" }}>
              <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0110 0v4"/>
              </svg>
              <span style={{ fontFamily: "var(--font-label)", fontSize: "10px", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                Secure checkout
              </span>
            </div>
          </motion.form>

          {/* ── ORDER SUMMARY ──────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15, duration: 0.55 }}
            className="sticky top-24"
            style={{ backgroundColor: "var(--bg-secondary)", borderRadius: 20, border: "1px solid var(--border-soft)", overflow: "hidden" }}
          >
            <div className="px-6 py-5" style={{ borderBottom: "1px solid var(--border-soft)" }}>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 400, color: "var(--text-dark)" }}>
                Order Summary
              </h2>
            </div>

            {/* Items */}
            <div className="px-6 py-5 space-y-3 max-h-64 overflow-y-auto custom-scrollbar" style={{ borderBottom: "1px solid var(--border-soft)" }}>
              {items.map((item) => (
                <div key={item._id} className="flex justify-between items-start gap-2">
                  <div className="flex-1 min-w-0">
                    <p style={{ fontFamily: "var(--font-body)", fontSize: "13px", fontWeight: 400, color: "var(--text-dark)" }} className="line-clamp-1">
                      {item.title}
                    </p>
                    <p style={{ fontFamily: "var(--font-body)", fontSize: "12px", fontWeight: 300, color: "var(--text-light)" }}>
                      Qty {item.qty} × ${item.price}
                    </p>
                  </div>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: "13px", fontWeight: 500, color: "var(--text-dark)", flexShrink: 0 }}>
                    ${(item.price * item.qty).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            {/* Totals */}
            <div className="px-6 py-5">
              <div className="flex justify-between mb-2">
                <span style={{ fontFamily: "var(--font-body)", fontSize: "13px", fontWeight: 300, color: "var(--text-muted)" }}>Subtotal</span>
                <span style={{ fontFamily: "var(--font-body)", fontSize: "13px", fontWeight: 500, color: "var(--text-dark)" }}>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between mb-4">
                <span style={{ fontFamily: "var(--font-body)", fontSize: "13px", fontWeight: 300, color: "var(--text-muted)" }}>Delivery</span>
                <span style={{ fontFamily: "var(--font-body)", fontSize: "13px", fontWeight: 500, color: "var(--green-primary)" }}>Free</span>
              </div>
              <div className="flex justify-between pt-4" style={{ borderTop: "1.5px solid var(--border-medium)" }}>
                <span style={{ fontFamily: "var(--font-display)", fontSize: "1.05rem", fontWeight: 400, color: "var(--text-dark)" }}>Total</span>
                <span style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 500, color: "var(--green-primary)" }}>
                  ${total.toFixed(2)}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
