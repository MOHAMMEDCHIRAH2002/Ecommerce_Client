import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Check, Lock, Truck } from "lucide-react";
import { useCart } from "../store/cartStore";
import { api } from "../app/api";
import Toast from "../components/Toast";

/* ── Floating-label field ─────────────────────────────────── */
function FloatingField({ label, type = "text", name, value, onChange, required = false, as = "input", rows = 3, placeholder = " " }) {
  const [focused, setFocused] = useState(false);
  const active = focused || (value && value !== "");

  return (
    <div style={{ position: "relative", paddingTop: "1.25rem" }}>
      <label
        style={{
          position: "absolute",
          left: 0,
          top: active ? "0.1rem" : "1.75rem",
          fontSize: active ? "0.68rem" : "0.9rem",
          fontWeight: active ? 700 : 400,
          letterSpacing: active ? "0.12em" : 0,
          textTransform: active ? "uppercase" : "none",
          color: focused ? "var(--accent-strong)" : "var(--muted)",
          transition: "all 0.22s ease",
          pointerEvents: "none",
          zIndex: 1,
        }}
      >
        {label}{required && " *"}
      </label>

      {as === "textarea" ? (
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          rows={rows}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            width: "100%",
            background: "transparent",
            border: "none",
            borderBottom: `1.5px solid ${focused ? "var(--accent)" : "rgba(83,57,41,0.18)"}`,
            padding: "0.5rem 0",
            fontFamily: "Manrope, sans-serif",
            fontSize: "0.95rem",
            color: "var(--text)",
            outline: "none",
            resize: "none",
            transition: "border-color 0.22s ease",
          }}
        />
      ) : (
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            width: "100%",
            background: "transparent",
            border: "none",
            borderBottom: `1.5px solid ${focused ? "var(--accent)" : "rgba(83,57,41,0.18)"}`,
            padding: "0.5rem 0",
            fontFamily: "Manrope, sans-serif",
            fontSize: "0.95rem",
            color: "var(--text)",
            outline: "none",
            transition: "border-color 0.22s ease",
          }}
        />
      )}
    </div>
  );
}

/* ── Step indicator ──────────────────────────────────────── */
function Steps({ current }) {
  const steps = ["Bag", "Details", "Confirm"];
  return (
    <div className="flex items-center gap-0 mb-10">
      {steps.map((s, i) => (
        <div key={s} className="flex items-center flex-1">
          <div className="flex flex-col items-center">
            <div
              style={{
                width: 32, height: 32, borderRadius: "50%",
                border: `2px solid ${i <= current ? "var(--accent)" : "rgba(83,57,41,0.15)"}`,
                backgroundColor: i < current ? "var(--accent)" : i === current ? "rgba(219,140,69,0.1)" : "transparent",
                display: "flex", alignItems: "center", justifyContent: "center",
                transition: "all 0.35s ease",
              }}
            >
              {i < current ? (
                <Check className="h-4 w-4" style={{ color: "white" }} />
              ) : (
                <span style={{
                  fontSize: "11px", fontWeight: 700,
                  color: i <= current ? "var(--accent-strong)" : "var(--muted)",
                }}>
                  {i + 1}
                </span>
              )}
            </div>
            <span
              className="mt-1.5"
              style={{
                fontSize: "10px", fontWeight: 700,
                letterSpacing: "0.12em", textTransform: "uppercase",
                color: i <= current ? "var(--accent-strong)" : "var(--muted)",
              }}
            >
              {s}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div
              className="flex-1 mx-3 mb-5"
              style={{
                height: 1,
                backgroundColor: i < current ? "var(--accent)" : "rgba(83,57,41,0.12)",
                transition: "background 0.35s ease",
              }}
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
  const [loading, setLoading]  = useState(false);
  const [toast, setToast]      = useState(null);
  const [formData, setFormData] = useState({
    name: "", phone: "", email: "", address: "", city: "", notes: "",
  });

  if (items.length === 0) { navigate("/cart"); return null; }

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        items: items.map(({ _id, title, price, qty, category }) => ({
          productId: _id, title, price, qty, category,
        })),
        customer: {
          name: formData.name,
          phone: formData.phone,
          email: formData.email || undefined,
          address: formData.address,
          city: formData.city,
          notes: formData.notes || undefined,
        },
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
    <div className="page-shell">
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}

      {/* ── PAGE HEADER ─────────────────────────── */}
      <div className="page-header">
        <div className="page-container">
          <span className="section-eyebrow block mb-3">Finalize Order</span>
          <h1
            className="luxury-heading"
            style={{ fontSize: "clamp(2rem,4vw,3rem)", color: "var(--text)" }}
          >
            Checkout
          </h1>
        </div>
      </div>

      <div className="page-container" style={{ paddingBlock: "clamp(2.5rem,5vw,4rem)" }}>
        <Steps current={1} />

        <div className="grid gap-10 lg:grid-cols-[1fr_360px] items-start">

          {/* ── FORM ──────────────────────────────── */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="space-y-8"
          >
            {/* Personal info */}
            <div className="luxury-card" style={{ padding: "2rem" }}>
              <h2 className="luxury-heading mb-7" style={{ fontSize: "1.4rem", color: "var(--text)" }}>
                Personal Information
              </h2>
              <div className="grid gap-6 md:grid-cols-2">
                <FloatingField label="Full Name" name="name" value={formData.name} onChange={handleChange} required />
                <FloatingField label="Phone Number" type="tel" name="phone" value={formData.phone} onChange={handleChange} required />
                <div className="md:col-span-2">
                  <FloatingField label="Email Address (optional)" type="email" name="email" value={formData.email} onChange={handleChange} />
                </div>
              </div>
            </div>

            {/* Delivery */}
            <div className="luxury-card" style={{ padding: "2rem" }}>
              <h2 className="luxury-heading mb-7" style={{ fontSize: "1.4rem", color: "var(--text)" }}>
                Delivery Address
              </h2>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="md:col-span-2">
                  <FloatingField label="Street Address" as="textarea" rows={2} name="address" value={formData.address} onChange={handleChange} required />
                </div>
                <FloatingField label="City" name="city" value={formData.city} onChange={handleChange} required />
                <FloatingField label="Delivery Notes (optional)" name="notes" value={formData.notes} onChange={handleChange} />
              </div>
            </div>

            {/* COD info */}
            <div
              className="flex items-start gap-4 px-5 py-4"
              style={{
                background: "linear-gradient(135deg, rgba(219,140,69,0.08), rgba(201,111,45,0.05))",
                borderRadius: 20,
                border: "1px solid rgba(219,140,69,0.18)",
              }}
            >
              <div
                className="flex items-center justify-center shrink-0 mt-0.5"
                style={{
                  width: 40, height: 40, borderRadius: "50%",
                  background: "rgba(219,140,69,0.12)",
                }}
              >
                <Truck className="h-5 w-5" style={{ color: "var(--accent-strong)" }} />
              </div>
              <div>
                <p className="font-bold text-sm mb-1" style={{ color: "var(--accent-strong)" }}>
                  Cash on Delivery
                </p>
                <p className="text-sm leading-6" style={{ color: "var(--muted)" }}>
                  Pay securely when your order arrives. No prepayment required. Free delivery on all orders.
                </p>
              </div>
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: loading ? 1 : 1.02 }}
              whileTap={{ scale: loading ? 1 : 0.97 }}
              className="lux-button w-full"
              style={{
                justifyContent: "center",
                opacity: loading ? 0.7 : 1,
                cursor: loading ? "wait" : "pointer",
                fontSize: "0.95rem",
                padding: "1.1rem",
              }}
            >
              {loading ? (
                <span className="flex items-center gap-2.5 justify-center">
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    style={{
                      display: "block", width: 16, height: 16,
                      border: "2px solid rgba(255,255,255,0.35)",
                      borderTopColor: "white",
                      borderRadius: "50%",
                    }}
                  />
                  Placing Order…
                </span>
              ) : (
                <>
                  Place Order — Cash on Delivery
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </motion.button>

            {/* Trust */}
            <div className="flex items-center justify-center gap-2" style={{ color: "var(--muted)" }}>
              <Lock className="h-3.5 w-3.5" />
              <span style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                Secure Checkout
              </span>
            </div>
          </motion.form>

          {/* ── ORDER SUMMARY ──────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15, duration: 0.55 }}
            className="sticky top-28"
          >
            <div className="luxury-card" style={{ padding: "1.75rem" }}>
              <h2 className="luxury-heading mb-6" style={{ fontSize: "1.4rem", color: "var(--text)" }}>
                Order Summary
              </h2>

              <div className="max-h-60 overflow-y-auto custom-scrollbar space-y-3 mb-5">
                {items.map((item) => (
                  <div key={item._id} className="flex justify-between items-start gap-2">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold truncate" style={{ color: "var(--text)" }}>
                        {item.title}
                      </p>
                      <p className="text-xs" style={{ color: "var(--muted)" }}>
                        Qty {item.qty} × ${item.price}
                      </p>
                    </div>
                    <p className="text-sm font-bold shrink-0" style={{ color: "var(--text)" }}>
                      ${(item.price * item.qty).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="section-divider mb-4" />

              <div className="space-y-3 mb-4">
                <div className="flex justify-between">
                  <span className="text-sm" style={{ color: "var(--muted)" }}>Subtotal</span>
                  <span className="text-sm font-semibold" style={{ color: "var(--text)" }}>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm" style={{ color: "var(--muted)" }}>Delivery</span>
                  <span className="text-sm font-bold" style={{ color: "#5a7a42" }}>Free</span>
                </div>
              </div>

              <div className="section-divider mb-4" />

              <div className="flex justify-between items-baseline">
                <span className="font-semibold" style={{ color: "var(--text)" }}>Total</span>
                <span
                  className="luxury-heading"
                  style={{ fontSize: "1.75rem", color: "var(--accent-strong)" }}
                >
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
