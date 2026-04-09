import { motion } from "framer-motion";

export default function ConfirmModal({ title, message, onConfirm, onCancel }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ backgroundColor: "rgba(15,10,8,0.8)", backdropFilter: "blur(6px)" }}
      onClick={onCancel}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ type: "spring", damping: 26, stiffness: 280 }}
        className="w-full max-w-md mx-4 p-8"
        style={{ backgroundColor: "var(--admin-surface)", border: "1px solid var(--admin-border-hover)" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Warning icon */}
        <div
          className="w-10 h-10 flex items-center justify-center mb-5"
          style={{ backgroundColor: "rgba(139,58,30,0.15)", border: "1px solid rgba(139,58,30,0.3)" }}
        >
          <svg className="w-5 h-5" style={{ color: "#fca5a5" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>

        <h3
          className="mb-2"
          style={{ fontFamily: "var(--font-heading)", fontSize: "1.1rem", color: "var(--admin-text)", fontWeight: 500 }}
        >
          {title}
        </h3>
        <p
          className="mb-8 text-sm leading-relaxed"
          style={{ color: "var(--admin-text-muted)", fontFamily: "var(--font-body)" }}
        >
          {message}
        </p>

        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 py-2.5 text-[10px] tracking-widest border transition-all duration-200"
            style={{ borderColor: "var(--admin-border)", color: "var(--admin-text-muted)", fontFamily: "var(--font-label)" }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--admin-border-hover)")}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--admin-border)")}
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-2.5 text-[10px] tracking-widest transition-all duration-200"
            style={{
              backgroundColor: "rgba(139,58,30,0.8)",
              color: "#fca5a5",
              fontFamily: "var(--font-label)",
              letterSpacing: "0.14em",
              border: "1px solid rgba(139,58,30,0.4)",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(139,58,30,1)")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "rgba(139,58,30,0.8)")}
          >
            Confirm Delete
          </button>
        </div>
      </motion.div>
    </div>
  );
}
