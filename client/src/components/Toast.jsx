import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Toast({ message, type = "success", onClose }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onClose, 350);
    }, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const isSuccess = type !== "error";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: -16, x: "-50%" }}
          animate={{ opacity: 1, y: 0,   x: "-50%" }}
          exit={{ opacity: 0, y: -12,    x: "-50%" }}
          transition={{ type: "spring", damping: 28, stiffness: 280 }}
          className="fixed top-20 left-1/2 z-100 flex items-center gap-3 px-5 py-3.5"
          style={{
            backgroundColor: "var(--bg-warm-white)",
            border: `1px solid ${isSuccess ? "var(--border-soft)" : "rgba(239,68,68,0.2)"}`,
            borderLeft: `3px solid ${isSuccess ? "var(--green-primary)" : "#ef4444"}`,
            borderRadius: 12,
            boxShadow: "0 8px 32px rgba(30,40,32,0.12)",
            minWidth: 240,
          }}
        >
          <div
            className="shrink-0 flex items-center justify-center"
            style={{ width: 28, height: 28, borderRadius: "50%", backgroundColor: isSuccess ? "var(--green-mist)" : "rgba(239,68,68,0.1)" }}
          >
            {isSuccess ? (
              <svg width="12" height="12" fill="none" stroke="var(--green-primary)" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/>
              </svg>
            ) : (
              <svg width="12" height="12" fill="none" stroke="#ef4444" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            )}
          </div>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "13.5px",
              fontWeight: 400,
              color: "var(--text-dark)",
              lineHeight: 1.4,
              flex: 1,
            }}
          >
            {message}
          </p>
          <button
            onClick={() => { setVisible(false); setTimeout(onClose, 350); }}
            style={{ color: "var(--text-light)", background: "none", border: "none", cursor: "pointer", padding: "2px", flexShrink: 0 }}
            aria-label="Close notification"
          >
            <svg width="11" height="11" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
