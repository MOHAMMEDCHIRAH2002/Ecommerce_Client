import { motion } from "framer-motion";

export default function Loader() {
  return (
    <div className="flex items-center justify-center" style={{ minHeight: 340 }}>
      <div className="flex flex-col items-center gap-6">
        {/* Dual-ring spinner */}
        <div className="relative" style={{ width: 52, height: 52 }}>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
            style={{
              position: "absolute", inset: 0,
              borderRadius: "50%",
              border: "2px solid rgba(219,140,69,0.15)",
              borderTopColor: "var(--accent)",
            }}
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "linear" }}
            style={{
              position: "absolute", inset: 8,
              borderRadius: "50%",
              border: "2px solid rgba(201,111,45,0.12)",
              borderBottomColor: "var(--accent-strong)",
            }}
          />
          {/* Center leaf dot */}
          <div
            style={{
              position: "absolute", inset: 0, margin: "auto",
              width: 10, height: 10,
              borderRadius: "50% 50% 50% 0",
              background: "var(--accent)",
              transform: "rotate(-45deg)",
            }}
          />
        </div>

        <motion.p
          animate={{ opacity: [0.4, 0.9, 0.4] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          style={{
            fontFamily: "Manrope, sans-serif",
            fontSize: "0.7rem",
            fontWeight: 700,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "var(--muted)",
          }}
        >
          Loading
        </motion.p>
      </div>
    </div>
  );
}
