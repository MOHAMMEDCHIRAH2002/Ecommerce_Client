import { motion } from "framer-motion";

export default function Loader() {
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="relative">
        {/* Outer spinning ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          className="w-20 h-20 border-4 border-primary-200 border-t-primary-500 rounded-full"
        />
        
        {/* Inner pulsing circle */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 m-auto w-12 h-12 bg-gradient-to-r from-primary-400 to-secondary-400 rounded-full"
        />
        
        {/* Center dot */}
        <div className="absolute inset-0 m-auto w-4 h-4 bg-white rounded-full shadow-md" />
      </div>
    </div>
  );
}
