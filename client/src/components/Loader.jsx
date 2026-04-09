import { motion } from "framer-motion";

export default function Loader() {
  return (
    <div className="flex items-center justify-center min-h-80">
      <div className="flex flex-col items-center gap-5">
        {/* Organic spinner — two rotating leaves */}
        <div className="relative w-10 h-10">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0"
            style={{ border: "1.5px solid transparent", borderTopColor: "var(--green-primary)", borderRadius: "50%", width: "100%", height: "100%" }}
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="absolute inset-2"
            style={{ border: "1.5px solid transparent", borderTopColor: "var(--green-pale)", borderRadius: "50%", width: "calc(100% - 16px)", height: "calc(100% - 16px)" }}
          />
          {/* Center leaf dot */}
          <div
            className="absolute inset-0 m-auto"
            style={{ width: 8, height: 8, borderRadius: "50% 50% 50% 0", backgroundColor: "var(--green-primary)", transform: "rotate(-45deg)" }}
          />
        </div>
        <p
          className="animate-gentle-pulse"
          style={{ fontFamily: "var(--font-label)", fontSize: "10px", letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--text-light)" }}
        >
          Loading
        </p>
      </div>
    </div>
  );
}
