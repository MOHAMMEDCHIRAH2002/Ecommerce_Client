import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../store/cartStore";

const API_BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace("/api", "");

export default function ProductCard({ product, showDiscount = false }) {
  const [isAdded, setIsAdded] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const add = useCart((state) => state.add);

  const imageUrl = product.images?.[0]
    ? product.images[0].startsWith("/uploads/")
      ? `${API_BASE_URL}${product.images[0]}`
      : product.images[0]
    : null;

  const handleAddToCart = (e) => {
    e.preventDefault();
    add(product, 1);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2200);
  };

  const handleFavorite = (e) => {
    e.preventDefault();
    setIsFavorite((v) => !v);
  };

  return (
    <Link to={`/product/${product._id}`} className="block">
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="group flex flex-col bg-white rounded-[22px] overflow-hidden"
        style={{
          fontFamily: "'Inter','Poppins',sans-serif",
          border: "1px solid #E2E8E5",
          boxShadow: "0 1px 3px rgba(0,0,0,0.04), 0 4px 14px rgba(0,0,0,0.05)",
          transition: "box-shadow 0.32s ease, border-color 0.32s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow =
            "0 4px 18px rgba(47,111,78,0.13), 0 18px 48px rgba(0,0,0,0.10)";
          e.currentTarget.style.borderColor = "rgba(47,111,78,0.32)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow =
            "0 1px 3px rgba(0,0,0,0.04), 0 4px 14px rgba(0,0,0,0.05)";
          e.currentTarget.style.borderColor = "#E2E8E5";
        }}
      >
        {/* ── Image area ── */}
        <div
          className="relative overflow-hidden shrink-0"
          style={{ backgroundColor: "#F2F7F4", aspectRatio: "1 / 1" }}
        >
          {/* Discount badge */}
          {showDiscount && product.discount && (
            <div
              className="absolute top-3 left-3 z-10 px-2.5 py-0.5 rounded-full text-[11px] font-bold text-white"
              style={{ backgroundColor: "#2F6F4E", boxShadow: "0 2px 6px rgba(47,111,78,0.35)" }}
            >
              -{product.discount}%
            </div>
          )}

          {/* Favorite button */}
          <motion.button
            onClick={handleFavorite}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.88 }}
            className="absolute top-3 right-3 z-10 w-[34px] h-[34px] rounded-full flex items-center justify-center"
            style={{
              backgroundColor: "rgba(255,255,255,0.90)",
              backdropFilter: "blur(6px)",
              WebkitBackdropFilter: "blur(6px)",
              border: `1.5px solid ${isFavorite ? "rgba(47,111,78,0.35)" : "rgba(0,0,0,0.07)"}`,
              boxShadow: "0 1px 6px rgba(0,0,0,0.08)",
              transition: "border-color 0.2s",
            }}
          >
            <motion.svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill={isFavorite ? "#2F6F4E" : "none"}
              stroke={isFavorite ? "#2F6F4E" : "#6B7280"}
              strokeWidth="2"
              animate={{ scale: isFavorite ? [1, 1.25, 1] : 1 }}
              transition={{ duration: 0.3 }}
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </motion.svg>
          </motion.button>

          {/* Product image */}
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={product.title}
              className="w-full h-full object-cover transition-transform duration-[520ms] ease-out group-hover:scale-[1.07]"
              draggable={false}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#B8CFC4" strokeWidth="1.5">
                <rect x="3" y="3" width="18" height="18" rx="4" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <path d="M21 15l-5-5L5 21" />
              </svg>
            </div>
          )}

          {/* Bottom gradient for depth */}
          <div
            className="absolute inset-x-0 bottom-0 h-14 pointer-events-none"
            style={{
              background: "linear-gradient(to top, rgba(0,0,0,0.09) 0%, transparent 100%)",
            }}
          />
        </div>

        {/* ── Info ── */}
        <div className="flex flex-col flex-1 px-4 pt-3 pb-0 gap-1">
          {/* Category pill */}
          <span
            className="inline-block self-start px-2.5 py-[3px] rounded-full text-[9.5px] font-bold tracking-wider uppercase"
            style={{ backgroundColor: "#EAF4EF", color: "#2F6F4E" }}
          >
            {product.category}
          </span>

          {/* Title */}
          <h3
            className="text-[13.5px] font-semibold leading-snug line-clamp-2"
            style={{ color: "#1A1A1A" }}
          >
            {product.title}
          </h3>

          {/* Price row */}
          <div className="flex items-baseline gap-2 pt-0.5 pb-3">
            <span
              className="font-bold"
              style={{ fontSize: 17, color: "#2F6F4E" }}
            >
              ${product.price}
            </span>
            {showDiscount && product.originalPrice && (
              <span className="text-[12px] text-gray-400 line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>
        </div>

        {/* ── Add to Cart — ALWAYS VISIBLE ── */}
        <div className="px-4 pb-4">
          <motion.button
            onClick={handleAddToCart}
            whileTap={{ scale: 0.96 }}
            className="w-full py-[10px] rounded-xl text-[12.5px] font-semibold flex items-center justify-center gap-2"
            style={{
              backgroundColor: isAdded ? "#EAF4EF" : "#2F6F4E",
              color: isAdded ? "#2F6F4E" : "#fff",
              boxShadow: isAdded
                ? "none"
                : "0 2px 10px rgba(47,111,78,0.24), 0 1px 3px rgba(47,111,78,0.16)",
              transition: "background-color 0.25s ease, color 0.25s ease, box-shadow 0.25s ease",
            }}
            onMouseEnter={(e) => {
              if (!isAdded) {
                e.currentTarget.style.boxShadow =
                  "0 4px 18px rgba(47,111,78,0.38), 0 1px 4px rgba(47,111,78,0.22)";
              }
            }}
            onMouseLeave={(e) => {
              if (!isAdded) {
                e.currentTarget.style.boxShadow =
                  "0 2px 10px rgba(47,111,78,0.24), 0 1px 3px rgba(47,111,78,0.16)";
              }
            }}
          >
            <AnimatePresence mode="wait">
              {isAdded ? (
                <motion.span
                  key="added"
                  initial={{ opacity: 0, scale: 0.82 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.82 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center gap-1.5"
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Added to Cart
                </motion.span>
              ) : (
                <motion.span
                  key="add"
                  initial={{ opacity: 0, scale: 0.82 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.82 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center gap-1.5"
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <path d="M16 10a4 4 0 0 1-8 0" />
                  </svg>
                  Add to Cart
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </motion.div>
    </Link>
  );
}
