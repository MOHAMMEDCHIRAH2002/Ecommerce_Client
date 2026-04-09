import { useEffect, useState } from "react";
import { api } from "../app/api";
import { motion } from "framer-motion";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid,
} from "recharts";
import KPI from "../components/KPI";

/* ── Custom chart tooltip ─────────────────────────────── */
function GoldTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="px-4 py-3 text-sm"
      style={{
        backgroundColor: "var(--admin-surface-3)",
        border: "1px solid var(--admin-border-hover)",
        fontFamily: "var(--font-body)",
        color: "var(--admin-text)",
      }}
    >
      {label && <p className="text-[10px] mb-1" style={{ color: "var(--admin-text-muted)", fontFamily: "var(--font-label)", letterSpacing: "0.1em" }}>{label}</p>}
      {payload.map((p, i) => (
        <p key={i} style={{ color: "var(--admin-accent)" }}>
          {p.name}: <strong>{typeof p.value === "number" && p.name?.toLowerCase().includes("rev") ? `$${p.value.toFixed(2)}` : p.value}</strong>
        </p>
      ))}
    </div>
  );
}

/* ── KPI icons ────────────────────────────────────────── */
const icons = {
  orders: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
    </svg>
  ),
  delivered: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
    </svg>
  ),
  revenue: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  category: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
    </svg>
  ),
};

/* ── Status badge colours ─────────────────────────────── */
const STATUS_CLASS = {
  PLACED:          "badge-placed",
  CONFIRMED:       "badge-confirmed",
  PACKED:          "badge-packed",
  OUT_FOR_DELIVERY:"badge-out",
  DELIVERED:       "badge-delivered",
  CANCELLED:       "badge-cancelled",
  RETURNED:        "badge-returned",
};

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get("/stats").then((r) => setStats(r.data)).catch(() => {});
  }, []);

  if (!stats) {
    return (
      <div className="flex items-center justify-center h-full">
        <div
          className="w-8 h-8 border-t border-r animate-spin"
          style={{ borderColor: "var(--admin-accent)", borderRadius: "50%" }}
        />
      </div>
    );
  }

  const pie  = stats.ordersByStatus || [];
  const bar  = stats.revenueByCategory || [];

  return (
    <div className="space-y-7 p-8" style={{ backgroundColor: "var(--admin-bg)" }}>
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p className="text-[10px] tracking-[0.2em] mb-1" style={{ fontFamily: "var(--font-label)", color: "var(--admin-text-dim)" }}>
          Overview
        </p>
        <h1
          style={{ fontFamily: "var(--font-heading)", fontSize: "1.5rem", fontWeight: 500, color: "var(--admin-text)" }}
        >
          Dashboard
        </h1>
      </motion.div>

      {/* ── KPI CARDS ──────────────────────────────── */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <KPI title="Total Orders"  value={stats.totalOrders}                        icon={icons.orders}    />
        <KPI title="Delivered"     value={stats.totalDelivered}                     icon={icons.delivered} />
        <KPI title="Revenue"       value={`$${(stats.totalRevenue || 0).toFixed(2)}`} icon={icons.revenue}   />
        <KPI title="Top Category"  value={bar[0]?.name || "—"}                      icon={icons.category}  />
      </div>

      {/* ── CHARTS ─────────────────────────────────── */}
      <div className="grid lg:grid-cols-2 gap-5">

        {/* Revenue by Category — Bar chart */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="p-6"
          style={{ backgroundColor: "var(--admin-surface)", border: "1px solid var(--admin-border)" }}
        >
          <p
            className="text-[10px] tracking-[0.14em] mb-1"
            style={{ fontFamily: "var(--font-label)", color: "var(--admin-text-dim)" }}
          >
            Revenue by Category
          </p>
          <h3
            className="mb-6"
            style={{ fontFamily: "var(--font-heading)", fontSize: "1rem", color: "var(--admin-text)" }}
          >
            Category Performance
          </h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={bar} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(196,146,74,0.08)" vertical={false} />
              <XAxis
                dataKey="name"
                tick={{ fill: "var(--admin-text-muted)", fontSize: 11, fontFamily: "var(--font-label)" }}
                axisLine={false} tickLine={false}
              />
              <YAxis
                tick={{ fill: "var(--admin-text-muted)", fontSize: 10, fontFamily: "var(--font-body)" }}
                axisLine={false} tickLine={false}
                tickFormatter={(v) => `$${v}`}
              />
              <Tooltip content={<GoldTooltip />} cursor={{ fill: "rgba(196,146,74,0.05)" }} />
              <Bar dataKey="total" name="Revenue" fill="var(--admin-accent)" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Orders by Status — Area-like visualization */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.5 }}
          className="p-6"
          style={{ backgroundColor: "var(--admin-surface)", border: "1px solid var(--admin-border)" }}
        >
          <p
            className="text-[10px] tracking-[0.14em] mb-1"
            style={{ fontFamily: "var(--font-label)", color: "var(--admin-text-dim)" }}
          >
            Order Breakdown
          </p>
          <h3
            className="mb-6"
            style={{ fontFamily: "var(--font-heading)", fontSize: "1rem", color: "var(--admin-text)" }}
          >
            Orders by Status
          </h3>

          <div className="space-y-3">
            {pie.map((entry, i) => {
              const total = pie.reduce((s, e) => s + e.count, 0) || 1;
              const pct   = Math.round((entry.count / total) * 100);
              return (
                <div key={i}>
                  <div className="flex items-center justify-between mb-1">
                    <span
                      className="text-[10px] tracking-widest"
                      style={{ fontFamily: "var(--font-label)", color: "var(--admin-text-muted)" }}
                    >
                      {entry._id}
                    </span>
                    <span
                      className="text-xs"
                      style={{ fontFamily: "var(--font-body)", color: "var(--admin-text)" }}
                    >
                      {entry.count} <span style={{ color: "var(--admin-text-muted)" }}>({pct}%)</span>
                    </span>
                  </div>
                  <div className="h-1.5 w-full" style={{ backgroundColor: "var(--admin-surface-3)" }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ delay: 0.3 + i * 0.05, duration: 0.7, ease: "easeOut" }}
                      className="h-full"
                      style={{ background: "linear-gradient(to right, var(--admin-accent), var(--admin-accent-pale))" }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* ── RECENT ORDERS TABLE ────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.5 }}
        style={{ backgroundColor: "var(--admin-surface)", border: "1px solid var(--admin-border)" }}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: "var(--admin-border)" }}>
          <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1rem", color: "var(--admin-text)" }}>
            Recent Activity
          </h3>
          <a
            href="/orders"
            className="text-[10px] tracking-[0.14em] transition-colors duration-200"
            style={{ fontFamily: "var(--font-label)", color: "var(--admin-muted)" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--admin-accent)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--admin-muted)")}
          >
            View All
          </a>
        </div>

        {stats.recentOrders && stats.recentOrders.length > 0 ? (
          <div className="overflow-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr style={{ borderBottom: "1px solid var(--admin-border)" }}>
                  {["Order ID", "Customer", "Total", "Status"].map((h) => (
                    <th
                      key={h}
                      className="px-6 py-3 text-left text-[10px] tracking-[0.14em]"
                      style={{ fontFamily: "var(--font-label)", color: "var(--admin-text-dim)" }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {stats.recentOrders.slice(0, 5).map((o, i) => (
                  <motion.tr
                    key={o._id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + i * 0.06 }}
                    style={{ borderBottom: "1px solid var(--admin-border)" }}
                    onMouseEnter={(e) => (e.currentTarget.style.borderLeft = "2px solid var(--admin-accent)")}
                    onMouseLeave={(e) => (e.currentTarget.style.borderLeft = "2px solid transparent")}
                  >
                    <td className="px-6 py-3.5 font-mono text-xs" style={{ color: "var(--admin-text-muted)" }}>
                      #{o._id.slice(-6).toUpperCase()}
                    </td>
                    <td className="px-6 py-3.5" style={{ color: "var(--admin-text)", fontFamily: "var(--font-body)" }}>
                      {o.customer?.name || "—"}
                    </td>
                    <td className="px-6 py-3.5" style={{ color: "var(--admin-accent)", fontFamily: "var(--font-heading)", fontWeight: 500 }}>
                      ${o.total?.toFixed(2)}
                    </td>
                    <td className="px-6 py-3.5">
                      <span
                        className={`px-2.5 py-1 text-[10px] tracking-widest ${STATUS_CLASS[o.status] || "badge-placed"}`}
                        style={{ fontFamily: "var(--font-label)" }}
                      >
                        {o.status}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="px-6 py-8 text-sm" style={{ color: "var(--admin-text-dim)", fontFamily: "var(--font-body)" }}>
            No recent orders.
          </p>
        )}
      </motion.div>
    </div>
  );
}
