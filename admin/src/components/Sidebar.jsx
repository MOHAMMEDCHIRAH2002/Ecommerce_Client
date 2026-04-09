import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const menuItems = [
  {
    path: "/",
    label: "Dashboard",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
  {
    path: "/orders",
    label: "Orders",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
    ),
  },
  {
    path: "/products",
    label: "Products",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
  },
  {
    path: "/users",
    label: "Users",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    path: "/settings",
    label: "Settings",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
];

export default function Sidebar() {
  const location  = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const isActive = (path) => location.pathname === path;

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 260 }}
      transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
      className="relative flex flex-col h-full overflow-hidden shrink-0"
      style={{ backgroundColor: "var(--admin-bg)", borderRight: "1px solid var(--admin-border)" }}
    >
      {/* ── LOGO ───────────────────────────────────── */}
      <div
        className="flex items-center gap-3 px-5 py-6 border-b"
        style={{ borderColor: "var(--admin-border)", height: 72 }}
      >
        <div
          className="w-7 h-7 flex items-center justify-center shrink-0"
          style={{ background: "var(--admin-accent)", transform: "rotate(45deg)" }}
        >
          <span style={{ transform: "rotate(-45deg)", fontSize: "10px", color: "var(--admin-bg)", fontFamily: "var(--font-label)", fontWeight: 700 }}>V</span>
        </div>

        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.2 }}
            >
              <p
                className="whitespace-nowrap"
                style={{ fontFamily: "var(--font-heading)", color: "var(--admin-accent)", fontSize: "1rem", fontWeight: 500, letterSpacing: "-0.01em" }}
              >
                Vibio Admin
              </p>
              <p
                className="text-[10px] whitespace-nowrap"
                style={{ color: "var(--admin-text-dim)", fontFamily: "var(--font-label)", letterSpacing: "0.12em" }}
              >
                Command Centre
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── NAV ITEMS ──────────────────────────────── */}
      <nav className="flex-1 py-4 overflow-y-auto overflow-x-hidden">
        {/* Thin gold separator label */}
        {!collapsed && (
          <p
            className="px-5 mb-3 text-[9px] tracking-[0.2em] uppercase"
            style={{ color: "var(--admin-text-dim)", fontFamily: "var(--font-label)" }}
          >
            Menu
          </p>
        )}

        {menuItems.map((item) => {
          const active = isActive(item.path);
          return (
            <Link
              key={item.path}
              to={item.path}
              title={collapsed ? item.label : undefined}
              className="relative flex items-center gap-3.5 px-5 py-3 transition-all duration-200"
              style={{
                color: active ? "var(--admin-accent)" : "var(--admin-text-muted)",
                backgroundColor: active ? "rgba(196,146,74,0.08)" : "transparent",
                borderLeft: active ? "2px solid var(--admin-accent)" : "2px solid transparent",
              }}
              onMouseEnter={(e) => {
                if (!active) {
                  e.currentTarget.style.color = "var(--admin-text)";
                  e.currentTarget.style.backgroundColor = "rgba(196,146,74,0.04)";
                }
              }}
              onMouseLeave={(e) => {
                if (!active) {
                  e.currentTarget.style.color = "var(--admin-text-muted)";
                  e.currentTarget.style.backgroundColor = "transparent";
                }
              }}
            >
              <span className="shrink-0">{item.icon}</span>

              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="whitespace-nowrap text-sm"
                    style={{ fontFamily: "var(--font-label)", letterSpacing: "0.08em", fontSize: "11px" }}
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>

              {/* Active dot for collapsed state */}
              {active && collapsed && (
                <span
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full"
                  style={{ backgroundColor: "var(--admin-accent)" }}
                />
              )}
            </Link>
          );
        })}
      </nav>

      {/* ── BOTTOM: collapse toggle + user ─────────── */}
      <div className="border-t" style={{ borderColor: "var(--admin-border)" }}>
        {/* User info */}
        {!collapsed && (
          <div className="flex items-center gap-3 px-5 py-4">
            <div
              className="w-8 h-8 flex items-center justify-center shrink-0 text-xs font-semibold"
              style={{ backgroundColor: "rgba(196,146,74,0.15)", color: "var(--admin-accent)", fontFamily: "var(--font-label)" }}
            >
              A
            </div>
            <div className="min-w-0">
              <p
                className="text-xs truncate"
                style={{ color: "var(--admin-text)", fontFamily: "var(--font-body)" }}
              >
                Administrator
              </p>
              <p
                className="text-[10px] truncate"
                style={{ color: "var(--admin-text-dim)", fontFamily: "var(--font-body)" }}
              >
                admin@vibio.com
              </p>
            </div>
          </div>
        )}

        {/* Collapse button */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center py-3 border-t transition-colors duration-200"
          style={{ borderColor: "var(--admin-border)", color: "var(--admin-text-dim)" }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "var(--admin-accent)")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "var(--admin-text-dim)")}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <motion.svg
            animate={{ rotate: collapsed ? 180 : 0 }}
            transition={{ duration: 0.35 }}
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
          </motion.svg>
        </button>
      </div>
    </motion.aside>
  );
}
