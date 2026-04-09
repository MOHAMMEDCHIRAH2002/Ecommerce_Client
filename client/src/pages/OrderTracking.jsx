import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { api } from "../app/api";
import Loader from "../components/Loader";

const STATUSES = ["PLACED", "CONFIRMED", "PACKED", "OUT_FOR_DELIVERY", "DELIVERED"];

const STATUS_META = {
  PLACED:           { label: "Order Placed",       icon: "📋", color: "var(--green-light)"   },
  CONFIRMED:        { label: "Confirmed",           icon: "✓",  color: "var(--green-primary)" },
  PACKED:           { label: "Packed",              icon: "📦", color: "var(--walnut)"        },
  OUT_FOR_DELIVERY: { label: "Out for Delivery",    icon: "🚚", color: "var(--walnut)"        },
  DELIVERED:        { label: "Delivered",           icon: "✓",  color: "var(--green-primary)" },
  CANCELLED:        { label: "Cancelled",           icon: "✕",  color: "#ef4444"              },
  RETURNED:         { label: "Returned",            icon: "↩",  color: "var(--stone)"         },
};

export default function OrderTracking() {
  const { id } = useParams();
  const [order, setOrder]   = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]   = useState(null);

  useEffect(() => {
    if (!id) return;
    const fetchOrder = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/orders/track/${id}`);
        setOrder(res.data);
      } catch {
        setError("Order not found. Please check your order ID.");
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id]);

  if (loading) return <Loader />;

  if (error) {
    return (
      <div
        className="min-h-screen flex items-center justify-center px-6"
        style={{ backgroundColor: "var(--bg-primary)", paddingTop: 60 }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-sm"
        >
          <div className="mb-6 mx-auto flex items-center justify-center" style={{ width: 72, height: 72, borderRadius: "50%", backgroundColor: "rgba(239,68,68,0.08)" }}>
            <svg width="28" height="28" fill="none" stroke="#ef4444" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
            </svg>
          </div>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", fontWeight: 400, color: "var(--text-dark)", marginBottom: 10 }}>
            Order Not Found
          </h2>
          <p style={{ fontFamily: "var(--font-body)", fontSize: "14px", fontWeight: 300, color: "var(--text-muted)", marginBottom: 24, lineHeight: 1.7 }}>
            {error}
          </p>
          <Link to="/shop" className="btn-organic">Back to Shop</Link>
        </motion.div>
      </div>
    );
  }

  if (!order) return null;

  const currentIndex = STATUSES.indexOf(order.status);
  const isFinal = order.status === "CANCELLED" || order.status === "RETURNED";
  const meta = STATUS_META[order.status] || STATUS_META.PLACED;

  return (
    <div style={{ backgroundColor: "var(--bg-primary)", minHeight: "100vh", paddingTop: 60 }}>
      <div className="max-w-5xl mx-auto px-6 lg:px-12 py-12">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mb-12"
        >
          <span className="section-label">Live tracking</span>
          <h1
            style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem,3.5vw,2.5rem)", fontWeight: 400, color: "var(--text-dark)", marginTop: 4 }}
          >
            Track Your Order
          </h1>
        </motion.div>

        {/* Order info strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="grid sm:grid-cols-3 gap-5 mb-8"
        >
          {[
            { label: "Order ID",    value: `#${order._id?.slice(-8).toUpperCase()}`, mono: true },
            { label: "Customer",    value: order.customer?.name },
            { label: "Total",       value: `$${order.total}`, large: true },
          ].map(({ label, value, mono, large }) => (
            <div
              key={label}
              className="px-6 py-5"
              style={{ backgroundColor: "var(--bg-warm-white)", borderRadius: 16, border: "1px solid var(--border-soft)" }}
            >
              <p style={{ fontFamily: "var(--font-label)", fontSize: "10px", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-light)", marginBottom: 6 }}>
                {label}
              </p>
              <p style={{
                fontFamily: large ? "var(--font-display)" : mono ? "monospace" : "var(--font-body)",
                fontSize: large ? "1.4rem" : "14px",
                fontWeight: large ? 500 : 400,
                color: large ? "var(--green-primary)" : "var(--text-dark)",
              }}>
                {value}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Progress tracker */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mb-8 p-8"
          style={{ backgroundColor: "var(--bg-warm-white)", borderRadius: 20, border: "1px solid var(--border-soft)" }}
        >
          <h2
            className="mb-8"
            style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", fontWeight: 400, color: "var(--text-dark)" }}
          >
            Order Status
          </h2>

          {isFinal ? (
            <div className="text-center py-6">
              <div
                className="mx-auto mb-4 flex items-center justify-center"
                style={{ width: 64, height: 64, borderRadius: "50%", backgroundColor: order.status === "CANCELLED" ? "rgba(239,68,68,0.08)" : "rgba(154,142,126,0.1)" }}
              >
                <span style={{ fontSize: "1.5rem" }}>{meta.icon}</span>
              </div>
              <p style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", fontWeight: 400, color: "var(--text-dark)" }}>
                {meta.label}
              </p>
            </div>
          ) : (
            <div className="relative">
              {/* Vertical connecting line */}
              <div
                className="absolute top-4 left-4"
                style={{ width: 1, height: `calc(100% - 2rem)`, backgroundColor: "var(--border-soft)" }}
              />
              {/* Progress fill */}
              <motion.div
                className="absolute top-4 left-4"
                style={{ width: 1, backgroundColor: "var(--green-primary)" }}
                initial={{ height: 0 }}
                animate={{ height: currentIndex > 0 ? `${(currentIndex / (STATUSES.length - 1)) * 100}%` : 0 }}
                transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
              />

              <div className="space-y-8">
                {STATUSES.map((status, i) => {
                  const done    = i <= currentIndex;
                  const current = i === currentIndex;
                  const sMeta   = STATUS_META[status];

                  return (
                    <motion.div
                      key={status}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + i * 0.08, duration: 0.45 }}
                      className="relative flex items-center gap-6 pl-11"
                    >
                      {/* Step circle */}
                      <motion.div
                        animate={{ scale: current ? [1, 1.12, 1] : 1 }}
                        transition={{ duration: 1.5, repeat: current ? Infinity : 0 }}
                        className="absolute left-0 flex items-center justify-center"
                        style={{
                          width: 32, height: 32,
                          borderRadius: "50%",
                          backgroundColor: done ? "var(--green-primary)" : "var(--bg-secondary)",
                          border: `2px solid ${done ? "var(--green-primary)" : "var(--border-soft)"}`,
                          boxShadow: current ? "0 0 0 4px rgba(61,90,71,0.12)" : "none",
                          transition: "all 0.4s",
                        }}
                      >
                        {done ? (
                          i < currentIndex ? (
                            <svg width="13" height="13" fill="none" stroke="white" strokeWidth="2.5" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/>
                            </svg>
                          ) : (
                            <div style={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: "white" }} />
                          )
                        ) : (
                          <div style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "var(--border-medium)" }} />
                        )}
                      </motion.div>

                      {/* Label */}
                      <div>
                        <p
                          style={{
                            fontFamily: "var(--font-body)",
                            fontSize: "14px",
                            fontWeight: done ? 500 : 300,
                            color: done ? "var(--text-dark)" : "var(--text-light)",
                          }}
                        >
                          {sMeta.label}
                        </p>
                        {current && (
                          <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            style={{ fontFamily: "var(--font-label)", fontSize: "9px", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--green-primary)", marginTop: 2 }}
                          >
                            Current status
                          </motion.p>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          )}
        </motion.div>

        {/* Order items + Delivery info */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Items */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35, duration: 0.5 }}
            className="p-7"
            style={{ backgroundColor: "var(--bg-warm-white)", borderRadius: 20, border: "1px solid var(--border-soft)" }}
          >
            <h2 className="mb-5" style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 400, color: "var(--text-dark)" }}>
              Order Items
            </h2>
            <div className="space-y-4">
              {order.items?.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45 + i * 0.07 }}
                  className="flex items-center justify-between py-3"
                  style={{ borderBottom: "1px solid var(--border-soft)" }}
                >
                  <div>
                    <p style={{ fontFamily: "var(--font-body)", fontSize: "14px", fontWeight: 400, color: "var(--text-dark)" }}>
                      {item.title}
                    </p>
                    <p style={{ fontFamily: "var(--font-label)", fontSize: "10px", letterSpacing: "0.1em", color: "var(--stone)", textTransform: "uppercase", marginTop: 2 }}>
                      {item.category} · Qty {item.qty}
                    </p>
                  </div>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: "15px", fontWeight: 500, color: "var(--green-primary)" }}>
                    ${(item.price * item.qty).toFixed(2)}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Delivery info */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="p-7"
            style={{ backgroundColor: "var(--bg-warm-white)", borderRadius: 20, border: "1px solid var(--border-soft)" }}
          >
            <h2 className="mb-5" style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 400, color: "var(--text-dark)" }}>
              Delivery Details
            </h2>
            <div className="space-y-4">
              {[
                { key: "Name",    val: order.customer?.name    },
                { key: "Phone",   val: order.customer?.phone   },
                { key: "Email",   val: order.customer?.email   },
                { key: "Address", val: order.customer?.address },
                { key: "City",    val: order.customer?.city    },
              ].filter(({ val }) => val).map(({ key, val }) => (
                <div key={key} className="flex gap-3">
                  <span
                    style={{ fontFamily: "var(--font-label)", fontSize: "9px", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-light)", width: 56, paddingTop: 2, flexShrink: 0 }}
                  >
                    {key}
                  </span>
                  <span style={{ fontFamily: "var(--font-body)", fontSize: "14px", fontWeight: 300, color: "var(--text-body)" }}>
                    {val}
                  </span>
                </div>
              ))}
              {order.customer?.notes && (
                <div
                  className="mt-4 px-4 py-3"
                  style={{ backgroundColor: "var(--green-mist)", borderRadius: 10 }}
                >
                  <p style={{ fontFamily: "var(--font-body)", fontSize: "13px", fontWeight: 300, color: "var(--green-primary)" }}>
                    <strong>Note:</strong> {order.customer.notes}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Back link */}
        <div className="mt-10 text-center">
          <Link to="/shop" className="btn-text" style={{ color: "var(--text-muted)", fontSize: "13px" }}>
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 16l-4-4m0 0l4-4m-4 4h18"/>
            </svg>
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
