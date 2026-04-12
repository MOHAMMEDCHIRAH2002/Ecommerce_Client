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
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleFavorite = (e) => {
    e.preventDefault();
    setIsFavorite((v) => !v);
  };

  return (
    <Link to={`/product/${product._id}`}>
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.25 }}
        className="group bg-white rounded-2xl overflow-hidden border border-[#E2E8E5] hover:border-[#6FAF8F] hover:shadow-lg transition-all duration-300"
        style={{ fontFamily: "'Inter','Poppins',sans-serif" }}
      >
        {/* Image area */}
        <div className="relative overflow-hidden" style={{ backgroundColor: "#F7F9F8", aspectRatio: "1 / 1" }}>

          {/* Discount badge */}
          {showDiscount && product.discount && (
            <div
              className="absolute top-3 left-3 z-10 px-2.5 py-0.5 rounded-full text-[11px] font-bold text-white"
              style={{ backgroundColor: "#2F6F4E" }}
            >
              -{product.discount}%
            </div>
          )}

          {/* Favorite */}
          <button
            onClick={handleFavorite}
            className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow-sm hover:scale-110 transition-transform duration-200"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill={isFavorite ? "#2F6F4E" : "none"}
              stroke={isFavorite ? "#2F6F4E" : "#6B7280"}
              strokeWidth="2"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>

          {/* Product image */}
          {imageUrl ? (
            <motion.img
              src={imageUrl}
              alt={product.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#C8D9D2" strokeWidth="1.5">
                <rect x="3" y="3" width="18" height="18" rx="4" />
                <circle cx="8.5" cy="8.5" r="1.5" /><path d="M21 15l-5-5L5 21" />
              </svg>
            </div>
          )}

          {/* Quick-add hover overlay */}
          <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 px-3 pb-3">
            <motion.button
              onClick={handleAddToCart}
              whileTap={{ scale: 0.97 }}
              className="w-full py-2 rounded-full text-white text-[12px] font-semibold shadow-md transition-colors duration-200 flex items-center justify-center gap-1.5"
              style={{ backgroundColor: isAdded ? "#6FAF8F" : "#2F6F4E" }}
            >
              <AnimatePresence mode="wait">
                {isAdded ? (
                  <motion.span
                    key="added"
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-1.5"
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    Added
                  </motion.span>
                ) : (
                  <motion.span
                    key="add"
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-1.5"
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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
        </div>

        {/* Info */}
        <div className="px-4 pt-3 pb-4 space-y-1.5">
          {/* Category pill */}
          <span
            className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold tracking-wider uppercase"
            style={{ backgroundColor: "#EAF4EF", color: "#2F6F4E" }}
          >
            {product.category}
          </span>

          {/* Title */}
          <h3 className="text-[14px] font-semibold text-[#1A1A1A] leading-snug line-clamp-2">
            {product.title}
          </h3>

          {/* Price row */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-baseline gap-1.5">
              <span className="text-[16px] font-bold" style={{ color: "#2F6F4E" }}>
                ${product.price}
              </span>
              {showDiscount && product.originalPrice && (
                <span className="text-[12px] text-gray-400 line-through">
                  ${product.originalPrice}
                </span>
              )}
            </div>
            {/* Mobile add-to-cart (always visible on mobile) */}
            <button
              onClick={handleAddToCart}
              className="sm:hidden w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-200"
              style={{ backgroundColor: "#EAF4EF", color: "#2F6F4E" }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </button>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
