import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X, AlertCircle } from "lucide-react";

export default function Toast({ message, type = "success", onClose }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onClose, 380);
    }, 3200);
    return () => clearTimeout(timer);
  }, [onClose]);

  const isSuccess = type !== "error";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: -18, x: "-50%" }}
          animate={{ opacity: 1, y: 0,   x: "-50%" }}
          exit={{ opacity: 0, y: -14,    x: "-50%", scale: 0.96 }}
          transition={{ type: "spring", damping: 28, stiffness: 300 }}
          className="fixed z-200 flex items-center gap-3.5 px-5 py-3.5"
          style={{
            top: 76,
            left: "50%",
            minWidth: 260,
            maxWidth: "90vw",
            background: "rgba(255,250,245,0.96)",
            border: `1px solid ${isSuccess ? "rgba(219,140,69,0.22)" : "rgba(201,60,60,0.22)"}`,
            borderLeft: `3px solid ${isSuccess ? "var(--accent)" : "#c93a3a"}`,
            borderRadius: 16,
            boxShadow: "0 16px 48px rgba(83,57,41,0.14)",
            backdropFilter: "blur(12px)",
          }}
        >
          {/* Icon */}
          <div
            className="shrink-0 flex items-center justify-center"
            style={{
              width: 32, height: 32, borderRadius: "50%",
              background: isSuccess
                ? "rgba(219,140,69,0.12)"
                : "rgba(201,60,60,0.1)",
            }}
          >
            {isSuccess
              ? <Check className="h-4 w-4" style={{ color: "var(--accent-strong)" }} />
              : <AlertCircle className="h-4 w-4" style={{ color: "#c93a3a" }} />
            }
          </div>

          {/* Message */}
          <p
            className="flex-1 text-sm font-semibold"
            style={{ color: "var(--text)", lineHeight: 1.5 }}
          >
            {message}
          </p>

          {/* Close */}
          <button
            onClick={() => { setVisible(false); setTimeout(onClose, 380); }}
            className="shrink-0 flex items-center justify-center rounded-full transition-colors duration-200"
            style={{
              width: 24, height: 24,
              background: "none", border: "none", cursor: "pointer",
              color: "var(--muted)",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
            aria-label="Dismiss"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
