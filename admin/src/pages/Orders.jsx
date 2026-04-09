import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { api } from "../app/api";

const STATUS_OPTIONS = [
  "PLACED","CONFIRMED","PACKED","OUT_FOR_DELIVERY","DELIVERED","CANCELLED","RETURNED",
];

const STATUS_CLASS = {
  PLACED:           "badge-placed",
  CONFIRMED:        "badge-confirmed",
  PACKED:           "badge-packed",
  OUT_FOR_DELIVERY: "badge-out",
  DELIVERED:        "badge-delivered",
  CANCELLED:        "badge-cancelled",
  RETURNED:         "badge-returned",
};

export default function Orders() {
  const [orders, setOrders]   = useState([]);
  const [sel, setSel]         = useState(null);
  const [status, setStatus]   = useState("");
  const [search, setSearch]   = useState("");
  const [filter, setFilter]   = useState("");

  const load = () => api.get("/orders").then((r) => setOrders(r.data));

  useEffect(() => { load(); }, []);

  const open = (o) => { setSel(o); setStatus(o.status); };

  const save = async () => {
    await api.put(`/orders/${sel._id}/status`, { status });
    await load();
    setSel(null);
  };

  const filtered = orders.filter((o) => {
    const matchSearch = !search ||
      o.customer?.name?.toLowerCase().includes(search.toLowerCase()) ||
      o._id.includes(search);
    const matchFilter = !filter || o.status === filter;
    return matchSearch && matchFilter;
  });

  const inputBase = {
    backgroundColor: "var(--admin-surface-2)",
    border: "1px solid var(--admin-border)",
    padding: "0.55rem 0.875rem",
    fontFamily: "var(--font-body)",
    fontSize: "13px",
    color: "var(--admin-text)",
    outline: "none",
  };

  return (
    <div className="p-8 space-y-6" style={{ backgroundColor: "var(--admin-bg)", minHeight: "100vh" }}>

      {/* Header */}
      <div>
        <p className="text-[10px] tracking-widest mb-1" style={{ fontFamily: "var(--font-label)", color: "var(--admin-text-dim)" }}>
          Management
        </p>
        <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "1.5rem", fontWeight: 500, color: "var(--admin-text)" }}>
          Orders
        </h1>
      </div>

      {/* Filters row */}
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          placeholder="Search by name or order ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ ...inputBase, flex: 1 }}
          onFocus={(e) => (e.target.style.borderColor = "var(--admin-accent)")}
          onBlur={(e) => (e.target.style.borderColor = "var(--admin-border)")}
        />
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={{ ...inputBase, minWidth: 180 }}
          onFocus={(e) => (e.target.style.borderColor = "var(--admin-accent)")}
          onBlur={(e) => (e.target.style.borderColor = "var(--admin-border)")}
        >
          <option value="">All Statuses</option>
          {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {/* Table */}
      <div
        className="overflow-auto"
        style={{ backgroundColor: "var(--admin-surface)", border: "1px solid var(--admin-border)" }}
      >
        <table className="min-w-full text-sm">
          <thead>
            <tr style={{ borderBottom: "1px solid var(--admin-border)" }}>
              {["Order ID", "Customer", "Phone", "Total", "Status", ""].map((h) => (
                <th
                  key={h}
                  className="px-6 py-4 text-left text-[10px] tracking-widest"
                  style={{ fontFamily: "var(--font-label)", color: "var(--admin-text-dim)" }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((o, i) => (
              <motion.tr
                key={o._id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.04 }}
                className="group transition-all duration-200"
                style={{ borderBottom: "1px solid var(--admin-border)" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "rgba(196,146,74,0.03)";
                  e.currentTarget.style.borderLeft = "2px solid var(--admin-accent)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                  e.currentTarget.style.borderLeft = "2px solid transparent";
                }}
              >
                <td className="px-6 py-4 font-mono text-xs" style={{ color: "var(--admin-text-muted)" }}>
                  #{o._id.slice(-6).toUpperCase()}
                </td>
                <td className="px-6 py-4" style={{ color: "var(--admin-text)", fontFamily: "var(--font-body)" }}>
                  {o.customer?.name || "—"}
                </td>
                <td className="px-6 py-4 text-xs" style={{ color: "var(--admin-text-muted)", fontFamily: "var(--font-body)" }}>
                  {o.customer?.phone || "—"}
                </td>
                <td className="px-6 py-4" style={{ color: "var(--admin-accent)", fontFamily: "var(--font-heading)", fontWeight: 600 }}>
                  ${o.total.toFixed(2)}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`px-2.5 py-1 text-[10px] tracking-widest ${STATUS_CLASS[o.status] || "badge-placed"}`}
                    style={{ fontFamily: "var(--font-label)" }}
                  >
                    {o.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => open(o)}
                    className="opacity-0 group-hover:opacity-100 text-[10px] tracking-widest px-3 py-1.5 border transition-all duration-200"
                    style={{ borderColor: "var(--admin-border-hover)", color: "var(--admin-accent)", fontFamily: "var(--font-label)" }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(196,146,74,0.08)")}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                  >
                    Manage
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <div className="py-16 text-center" style={{ color: "var(--admin-text-dim)", fontFamily: "var(--font-body)" }}>
            No orders match your filters.
          </div>
        )}
      </div>

      {/* ── ORDER DETAIL DRAWER ──────────────────── */}
      <AnimatePresence>
        {sel && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50"
              style={{ backgroundColor: "rgba(15,10,8,0.75)", backdropFilter: "blur(5px)" }}
              onClick={() => setSel(null)}
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              className="fixed right-0 top-0 h-full w-full max-w-[520px] z-50 flex flex-col overflow-y-auto"
              style={{ backgroundColor: "var(--admin-surface)", borderLeft: "1px solid var(--admin-border-hover)" }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Drawer header */}
              <div
                className="flex items-center justify-between px-8 py-5 border-b sticky top-0"
                style={{ borderColor: "var(--admin-border)", backgroundColor: "var(--admin-surface)" }}
              >
                <div>
                  <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.1rem", color: "var(--admin-text)", fontWeight: 500 }}>
                    Order Details
                  </h3>
                  <p className="text-[10px] tracking-widest mt-0.5" style={{ fontFamily: "var(--font-label)", color: "var(--admin-accent)" }}>
                    #{sel._id.slice(-6).toUpperCase()}
                  </p>
                </div>
                <button
                  onClick={() => setSel(null)}
                  className="w-7 h-7 flex items-center justify-center transition-colors"
                  style={{ color: "var(--admin-text-dim)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--admin-accent)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "var(--admin-text-dim)")}
                >
                  ✕
                </button>
              </div>

              <div className="flex-1 px-8 py-6 space-y-5">
                {/* Order summary */}
                <div className="grid grid-cols-2 gap-4">
                  <InfoBlock label="Order ID" value={`#${sel._id.slice(-6).toUpperCase()}`} mono />
                  <InfoBlock label="Total" value={`$${sel.total.toFixed(2)}`} gold />
                </div>

                {/* Status timeline */}
                <div>
                  <p className="text-[10px] tracking-widest mb-3" style={{ fontFamily: "var(--font-label)", color: "var(--admin-text-dim)" }}>
                    Status Timeline
                  </p>
                  <div className="relative pl-4">
                    <div className="absolute left-0 top-0 bottom-0 w-px" style={{ backgroundColor: "var(--admin-border)" }} />
                    {STATUS_OPTIONS.slice(0, STATUS_OPTIONS.indexOf(sel.status) + 1).map((s, i) => (
                      <div key={s} className="relative flex items-center gap-3 mb-3 last:mb-0">
                        <div
                          className="absolute -left-[17px] w-2.5 h-2.5"
                          style={{
                            backgroundColor: s === sel.status ? "var(--admin-accent)" : "var(--admin-surface-3)",
                            border: `1px solid ${s === sel.status ? "var(--admin-accent)" : "var(--admin-border)"}`,
                            transform: "rotate(45deg)",
                          }}
                        />
                        <span
                          className="text-[10px] tracking-widest"
                          style={{
                            fontFamily: "var(--font-label)",
                            color: s === sel.status ? "var(--admin-accent)" : "var(--admin-text-dim)",
                          }}
                        >
                          {s}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Customer info */}
                <div className="p-5" style={{ backgroundColor: "var(--admin-surface-2)", border: "1px solid var(--admin-border)" }}>
                  <p className="text-[10px] tracking-widest mb-3" style={{ fontFamily: "var(--font-label)", color: "var(--admin-text-dim)" }}>
                    Customer
                  </p>
                  <div className="space-y-1.5">
                    {[
                      ["Name",    sel.customer?.name],
                      ["Phone",   sel.customer?.phone],
                      ["Email",   sel.customer?.email],
                      ["Address", sel.customer?.address && `${sel.customer.address}, ${sel.customer.city}`],
                      ["Notes",   sel.customer?.notes],
                    ].filter(([, v]) => v).map(([k, v]) => (
                      <div key={k} className="flex gap-3 text-xs">
                        <span className="w-16 shrink-0" style={{ color: "var(--admin-text-dim)", fontFamily: "var(--font-label)", letterSpacing: "0.08em" }}>{k}</span>
                        <span style={{ color: "var(--admin-text)", fontFamily: "var(--font-body)" }}>{v}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Order items */}
                <div className="p-5" style={{ backgroundColor: "var(--admin-surface-2)", border: "1px solid var(--admin-border)" }}>
                  <p className="text-[10px] tracking-widest mb-3" style={{ fontFamily: "var(--font-label)", color: "var(--admin-text-dim)" }}>
                    Items
                  </p>
                  <div className="space-y-2">
                    {sel.items?.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-sm">
                        <span style={{ color: "var(--admin-text)", fontFamily: "var(--font-body)" }}>
                          {item.title} <span style={{ color: "var(--admin-text-dim)" }}>×{item.qty}</span>
                        </span>
                        <span style={{ color: "var(--admin-accent)", fontFamily: "var(--font-heading)", fontWeight: 500 }}>
                          ${(item.price * item.qty).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Status update */}
                <div>
                  <p className="text-[10px] tracking-widest mb-2" style={{ fontFamily: "var(--font-label)", color: "var(--admin-text-dim)" }}>
                    Update Status
                  </p>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    style={{
                      width: "100%",
                      backgroundColor: "var(--admin-surface-2)",
                      border: "1px solid var(--admin-border)",
                      padding: "0.65rem 0.875rem",
                      fontFamily: "var(--font-body)",
                      fontSize: "13px",
                      color: "var(--admin-text)",
                      outline: "none",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "var(--admin-accent)")}
                    onBlur={(e) => (e.target.style.borderColor = "var(--admin-border)")}
                  >
                    {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>

              {/* Drawer footer */}
              <div
                className="px-8 py-5 border-t flex gap-3"
                style={{ borderColor: "var(--admin-border)" }}
              >
                <button
                  onClick={() => setSel(null)}
                  className="flex-1 py-2.5 text-[10px] tracking-widest border transition-colors duration-200"
                  style={{ borderColor: "var(--admin-border)", color: "var(--admin-text-muted)", fontFamily: "var(--font-label)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--admin-border-hover)")}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--admin-border)")}
                >
                  Close
                </button>
                <button onClick={save} className="flex-1 btn-admin-gold justify-center">
                  Save Status
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function InfoBlock({ label, value, mono, gold }) {
  return (
    <div className="p-4" style={{ backgroundColor: "var(--admin-surface-2)", border: "1px solid var(--admin-border)" }}>
      <p className="text-[10px] tracking-widest mb-1" style={{ fontFamily: "var(--font-label)", color: "var(--admin-text-dim)" }}>
        {label}
      </p>
      <p
        style={{
          fontFamily: gold ? "var(--font-heading)" : mono ? "monospace" : "var(--font-body)",
          color: gold ? "var(--admin-accent)" : "var(--admin-text)",
          fontSize: gold ? "1.1rem" : "0.875rem",
          fontWeight: gold ? 600 : 400,
        }}
      >
        {value}
      </p>
    </div>
  );
}
