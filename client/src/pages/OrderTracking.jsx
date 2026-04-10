import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Check, MapPin, Package, Phone, User } from "lucide-react";
import { api } from "../app/api";
import Loader from "../components/Loader";

const STATUSES = ["PLACED", "CONFIRMED", "PACKED", "OUT_FOR_DELIVERY", "DELIVERED"];

const STATUS_META = {
  PLACED:           { label: "Order Placed",    desc: "We received your order."          },
  CONFIRMED:        { label: "Confirmed",        desc: "Your order is confirmed."         },
  PACKED:           { label: "Packed",           desc: "Your items are packed and ready." },
  OUT_FOR_DELIVERY: { label: "Out for Delivery", desc: "Your order is on its way."        },
  DELIVERED:        { label: "Delivered",        desc: "Successfully delivered. Enjoy!"   },
  CANCELLED:        { label: "Cancelled",        desc: "This order has been cancelled."   },
  RETURNED:         { label: "Returned",         desc: "This order has been returned."    },
};

export default function OrderTracking() {
  const { id }  = useParams();
  const [order, setOrder]     = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  useEffect(() => {
    if (!id) return;
    const fetchOrder = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/orders/track/${id}`);
        setOrder(res.data);
      } catch {
        setError("Order not found. Please check your order ID and try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id]);

  if (loading) return <Loader />;

  /* ── Error state ─────────────────────────────────────────── */
  if (error) {
    return (
      <div className="page-shell" style={{ minHeight: "70vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
          className="luxury-card text-center"
          style={{ maxWidth: 440, width: "100%", padding: "3rem 2.5rem" }}
        >
          <div
            className="mx-auto mb-6 flex items-center justify-center"
            style={{ width: 80, height: 80, borderRadius: "50%", background: "rgba(201,60,60,0.08)", border: "1px solid rgba(201,60,60,0.15)" }}
          >
            <svg width="28" height="28" fill="none" stroke="#c93a3a" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
            </svg>
          </div>
          <h2 className="luxury-heading mb-3" style={{ fontSize: "1.8rem", color: "var(--text)" }}>
            Order Not Found
          </h2>
          <p className="mb-8 text-sm leading-7" style={{ color: "var(--muted)" }}>{error}</p>
          <Link to="/shop" className="lux-button">
            Back to Shop <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    );
  }

  if (!order) return null;

  const currentIndex = STATUSES.indexOf(order.status);
  const isFinal      = order.status === "CANCELLED" || order.status === "RETURNED";

  return (
    <div className="page-shell">
      {/* ── PAGE HEADER ─────────────────────────── */}
      <div className="page-header">
        <div className="page-container">
          <span className="section-eyebrow block mb-3">Live Tracking</span>
          <h1 className="luxury-heading" style={{ fontSize: "clamp(2rem,4vw,3rem)", color: "var(--text)" }}>
            Track Your Order
          </h1>
        </div>
      </div>

      <div className="page-container" style={{ paddingBlock: "clamp(2.5rem,5vw,4rem)" }}>

        {/* ── ORDER INFO STRIP ─────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="grid gap-4 sm:grid-cols-3 mb-8"
        >
          {[
            { label: "Order ID",  value: `#${order._id?.slice(-8).toUpperCase()}`, mono: true  },
            { label: "Customer",  value: order.customer?.name                                  },
            { label: "Total",     value: `$${order.total}`,                        large: true  },
          ].map(({ label, value, mono, large }) => (
            <div key={label} className="luxury-card" style={{ padding: "1.25rem 1.5rem" }}>
              <p style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--muted)", marginBottom: "0.4rem" }}>
                {label}
              </p>
              <p style={{
                fontFamily: large ? '"Cormorant Garamond", Georgia, serif' : mono ? "monospace" : "Manrope, sans-serif",
                fontSize: large ? "1.6rem" : "0.95rem",
                fontWeight: large ? 500 : 600,
                color: large ? "var(--accent-strong)" : "var(--text)",
                lineHeight: 1.2,
              }}>
                {value}
              </p>
            </div>
          ))}
        </motion.div>

        {/* ── STATUS TRACKER ───────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.55 }}
          className="luxury-card mb-8"
          style={{ padding: "2rem 2.5rem" }}
        >
          <h2 className="luxury-heading mb-8" style={{ fontSize: "1.4rem", color: "var(--text)" }}>
            Order Status
          </h2>

          {isFinal ? (
            <div className="py-6 text-center">
              <div
                className="mx-auto mb-4 flex items-center justify-center"
                style={{ width: 72, height: 72, borderRadius: "50%", background: order.status === "CANCELLED" ? "rgba(201,60,60,0.08)" : "rgba(219,140,69,0.1)" }}
              >
                <span style={{ fontSize: "2rem" }}>{order.status === "CANCELLED" ? "✕" : "↩"}</span>
              </div>
              <p className="luxury-heading" style={{ fontSize: "1.4rem", color: "var(--text)" }}>
                {STATUS_META[order.status]?.label}
              </p>
              <p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>
                {STATUS_META[order.status]?.desc}
              </p>
            </div>
          ) : (
            <div className="relative">
              {/* Track line */}
              <div className="absolute left-[15px] top-5" style={{ width: 2, height: "calc(100% - 2.5rem)", background: "rgba(83,57,41,0.1)", borderRadius: 2 }} />
              {/* Progress fill */}
              <motion.div
                className="absolute left-[15px] top-5"
                style={{ width: 2, borderRadius: 2, background: "linear-gradient(180deg,var(--accent),var(--accent-strong))" }}
                initial={{ height: 0 }}
                animate={{ height: currentIndex > 0 ? `${(currentIndex / (STATUSES.length - 1)) * 100}%` : "0%" }}
                transition={{ duration: 1.1, delay: 0.4, ease: "easeOut" }}
              />

              <div className="space-y-7">
                {STATUSES.map((status, i) => {
                  const done    = i <= currentIndex;
                  const current = i === currentIndex;
                  const meta    = STATUS_META[status];
                  return (
                    <motion.div
                      key={status}
                      initial={{ opacity: 0, x: -14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + i * 0.08, duration: 0.42 }}
                      className="relative flex items-start gap-6 pl-10"
                    >
                      {/* Step circle */}
                      <motion.div
                        animate={current ? { scale: [1, 1.1, 1] } : { scale: 1 }}
                        transition={{ duration: 1.6, repeat: current ? Infinity : 0, ease: "easeInOut" }}
                        className="absolute left-0 flex items-center justify-center"
                        style={{
                          width: 32, height: 32, borderRadius: "50%",
                          border: `2px solid ${done ? "var(--accent)" : "rgba(83,57,41,0.15)"}`,
                          background: done ? "linear-gradient(135deg,#e09a57,#c96f2d)" : "rgba(255,252,248,0.9)",
                          boxShadow: current ? "0 0 0 5px rgba(219,140,69,0.15)" : "none",
                          transition: "all 0.4s ease",
                        }}
                      >
                        {done
                          ? i < currentIndex
                            ? <Check className="h-3.5 w-3.5 text-white" />
                            : <div style={{ width: 8, height: 8, borderRadius: "50%", background: "white" }} />
                          : <div style={{ width: 6, height: 6, borderRadius: "50%", background: "rgba(83,57,41,0.2)" }} />
                        }
                      </motion.div>

                      <div>
                        <p className="font-semibold" style={{ fontSize: "0.95rem", color: done ? "var(--text)" : "var(--muted)", transition: "color 0.35s" }}>
                          {meta.label}
                        </p>
                        {current && (
                          <motion.p
                            initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
                            className="mt-0.5 text-xs font-bold uppercase tracking-widest"
                            style={{ color: "var(--accent-strong)" }}
                          >
                            Current Status
                          </motion.p>
                        )}
                        {done && !current && (
                          <p className="mt-0.5 text-xs" style={{ color: "var(--muted)" }}>{meta.desc}</p>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          )}
        </motion.div>

        {/* ── ITEMS + DELIVERY ─────────────────────── */}
        <div className="grid gap-6 lg:grid-cols-2">

          {/* Order items */}
          <motion.div
            initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="luxury-card" style={{ padding: "1.75rem" }}
          >
            <h2 className="luxury-heading mb-5" style={{ fontSize: "1.3rem", color: "var(--text)" }}>
              Order Items
            </h2>
            <div className="space-y-4">
              {order.items?.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.07 }}
                  className="flex items-center justify-between py-3"
                  style={{ borderBottom: "1px solid rgba(83,57,41,0.08)" }}
                >
                  <div>
                    <p className="font-semibold text-sm" style={{ color: "var(--text)" }}>{item.title}</p>
                    <p className="mt-0.5 text-xs uppercase tracking-widest" style={{ color: "var(--muted)" }}>
                      {item.category} · Qty {item.qty}
                    </p>
                  </div>
                  <p className="luxury-heading" style={{ fontSize: "1.1rem", color: "var(--accent-strong)" }}>
                    ${(item.price * item.qty).toFixed(2)}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Delivery details */}
          <motion.div
            initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35, duration: 0.5 }}
            className="luxury-card" style={{ padding: "1.75rem" }}
          >
            <h2 className="luxury-heading mb-5" style={{ fontSize: "1.3rem", color: "var(--text)" }}>
              Delivery Details
            </h2>
            <div className="space-y-4">
              {[
                { Icon: User,   label: "Name",    value: order.customer?.name    },
                { Icon: Phone,  label: "Phone",   value: order.customer?.phone   },
                { Icon: MapPin, label: "Address", value: order.customer?.address },
                { Icon: MapPin, label: "City",    value: order.customer?.city    },
              ].filter((r) => r.value).map(({ Icon, label, value }) => (
                <div key={label} className="flex items-start gap-3">
                  <div
                    className="flex items-center justify-center shrink-0 mt-0.5"
                    style={{ width: 30, height: 30, borderRadius: "50%", background: "rgba(219,140,69,0.1)" }}
                  >
                    <Icon className="h-3.5 w-3.5" style={{ color: "var(--accent-strong)" }} />
                  </div>
                  <div>
                    <p className="text-[0.65rem] uppercase tracking-widest font-bold" style={{ color: "var(--muted)" }}>
                      {label}
                    </p>
                    <p className="text-sm font-semibold mt-0.5" style={{ color: "var(--text)" }}>{value}</p>
                  </div>
                </div>
              ))}
              {order.customer?.notes && (
                <div className="mt-4 px-4 py-3" style={{ background: "rgba(219,140,69,0.07)", borderRadius: 12, border: "1px solid rgba(219,140,69,0.15)" }}>
                  <p className="text-sm" style={{ color: "var(--accent-strong)" }}>
                    <strong>Note:</strong> {order.customer.notes}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Back to shop */}
        <div className="mt-10 text-center">
          <Link to="/shop" className="ghost-button">
            Continue Shopping <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
