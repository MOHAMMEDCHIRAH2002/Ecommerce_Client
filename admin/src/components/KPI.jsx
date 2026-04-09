import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

export default function KPI({ title, value, icon, trend, trendUp }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden p-6 transition-all duration-300"
      style={{
        backgroundColor: "var(--admin-surface)",
        border: "1px solid var(--admin-border)",
        borderLeft: "3px solid var(--admin-accent)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "0 0 32px rgba(196,146,74,0.08)";
        e.currentTarget.style.borderColor = "var(--admin-border-hover)";
        e.currentTarget.style.transform = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.style.borderColor = "var(--admin-border)";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      {/* Subtle background glow */}
      <div
        className="absolute top-0 right-0 w-24 h-24 pointer-events-none"
        style={{
          background: "radial-gradient(circle at top right, rgba(196,146,74,0.07), transparent 70%)",
        }}
      />

      <div className="flex items-start justify-between mb-4">
        <p
          className="text-[10px] tracking-[0.16em] uppercase"
          style={{ fontFamily: "var(--font-label)", color: "var(--admin-text-muted)" }}
        >
          {title}
        </p>
        {icon && (
          <div
            className="w-8 h-8 flex items-center justify-center"
            style={{ backgroundColor: "rgba(196,146,74,0.1)", color: "var(--admin-accent)" }}
          >
            {icon}
          </div>
        )}
      </div>

      <motion.p
        className="count-up"
        style={{
          fontFamily: "var(--font-heading)",
          fontSize: "1.9rem",
          fontWeight: 600,
          color: "var(--admin-text)",
          lineHeight: 1,
          marginBottom: trend ? "0.75rem" : 0,
        }}
      >
        {value}
      </motion.p>

      {trend && (
        <p
          className="text-xs flex items-center gap-1"
          style={{
            color: trendUp ? "#86efac" : "#fca5a5",
            fontFamily: "var(--font-body)",
          }}
        >
          <span>{trendUp ? "↑" : "↓"}</span>
          {trend}
        </p>
      )}
    </motion.div>
  );
}
