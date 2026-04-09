import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../store/cartStore";

const API_BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace('/api', '');

const HeartIcon = ({ filled }) => (
  <svg
    width="16" height="16"
    fill={filled ? "var(--green-primary)" : "none"}
    stroke={filled ? "var(--green-primary)" : "currentColor"}
    strokeWidth="1.5"
    viewBox="0 0 24 24"
    style={{ transition: "all 0.25s ease" }}
  >
    <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
  </svg>
);

export default function ProductCard({ product, showDiscount = false }) {
  const [isAdded, setIsAdded]       = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [hovered, setHovered]       = useState(false);
  const add = useCart((s) => s.add);

  const imageUrl = product.images?.[0]
    ? product.images[0].startsWith('/uploads/')
      ? `${API_BASE_URL}${product.images[0]}`
      : product.images[0]
    : null;

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    add(product, 1);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2200);
  };

  const handleFav = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFavorite(!isFavorite);
  };

  return (
    <Link to={`/product/${product._id}`} style={{ textDecoration: "none", display: "block" }}>
      <motion.article
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        whileHover={{ y: -4 }}
        transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
        style={{
          background: "#ffffff",
          borderRadius: "20px",
          border: "1px solid var(--border-soft)",
          overflow: "hidden",
          boxShadow: hovered ? "var(--shadow-hover)" : "var(--shadow-card)",
          transition: "box-shadow 0.4s ease",
        }}
      >
        {/* ── IMAGE AREA ─────────────────────────── */}
        <div
          className="relative overflow-hidden"
          style={{ aspectRatio: "1/1", backgroundColor: "var(--bg-soft-green)" }}
        >
          {/* Category badge — top left */}
          <div className="absolute top-3 left-3 z-10">
            <span className="badge-organic" style={{ fontSize: "9px" }}>
              {product.category === "cosmetics" ? "Skincare" : "Organic Food"}
            </span>
          </div>

          {/* Discount badge — if applicable */}
          {showDiscount && product.discount && (
            <div className="absolute top-3 left-3 z-10 mt-7">
              <span
                className="label-cinzel px-2.5 py-1"
                style={{
                  backgroundColor: "var(--green-primary)",
                  color: "white",
                  borderRadius: "100px",
                  fontSize: "9px",
                }}
              >
                -{product.discount}%
              </span>
            </div>
          )}

          {/* Wishlist — top right, fades in on hover */}
          <AnimatePresence>
            {(hovered || isFavorite) && (
              <motion.button
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.22 }}
                onClick={handleFav}
                className="absolute top-3 right-3 z-10 flex items-center justify-center"
                style={{
                  width: 34, height: 34,
                  borderRadius: "50%",
                  backgroundColor: "rgba(255,255,255,0.9)",
                  backdropFilter: "blur(4px)",
                  border: "1px solid var(--border-soft)",
                  color: isFavorite ? "var(--green-primary)" : "var(--stone)",
                  cursor: "pointer",
                }}
                aria-label="Add to wishlist"
              >
                <HeartIcon filled={isFavorite} />
              </motion.button>
            )}
          </AnimatePresence>

          {/* Product image */}
          {imageUrl ? (
            <motion.img
              src={imageUrl}
              alt={product.title}
              className="w-full h-full object-cover"
              animate={{ scale: hovered ? 1.08 : 1 }}
              transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--green-pale)" strokeWidth="1" style={{ opacity: 0.5 }}>
                <path d="M12 2C8 2 5 5 5 10c0 6 7 12 7 12s7-6 7-12c0-5-3-8-7-8z"/>
              </svg>
            </div>
          )}

          {/* Add-to-cart overlay — slides up on hover */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: hovered ? "0%" : "100%" }}
            transition={{ duration: 0.38, ease: [0.4, 0, 0.2, 1] }}
            className="absolute inset-x-0 bottom-0 px-4 pb-4 pt-8 z-10"
            style={{
              background: "linear-gradient(to top, rgba(30,40,32,0.65) 0%, transparent 100%)",
            }}
          >
            <motion.button
              onClick={handleAdd}
              whileTap={{ scale: 0.95 }}
              className="w-full btn-organic"
              style={{
                backgroundColor: isAdded ? "var(--green-medium)" : "rgba(255,255,255,0.95)",
                color: isAdded ? "#ffffff" : "var(--green-primary)",
                backdropFilter: "blur(8px)",
                borderRadius: "100px",
                fontSize: "12px",
                padding: "0.65rem 1.25rem",
              }}
              aria-label="Add to cart"
            >
              {isAdded ? (
                <span className="flex items-center gap-2 justify-center">
                  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/>
                  </svg>
                  Added
                </span>
              ) : (
                "Add to Cart"
              )}
            </motion.button>
          </motion.div>
        </div>

        {/* ── CONTENT ────────────────────────────── */}
        <div className="p-4">
          {/* Product name */}
          <h3
            className="line-clamp-1 mb-1.5"
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "15px",
              fontWeight: 400,
              color: "var(--text-dark)",
              lineHeight: 1.4,
            }}
          >
            {product.title}
          </h3>

          {/* Price row */}
          <div className="flex items-center gap-2.5">
            {showDiscount && product.originalPrice ? (
              <>
                <span
                  style={{ fontFamily: "var(--font-body)", fontSize: "13px", color: "var(--text-light)", textDecoration: "line-through" }}
                >
                  ${product.originalPrice}
                </span>
                <span
                  style={{ fontFamily: "var(--font-body)", fontSize: "16px", fontWeight: 500, color: "var(--green-primary)" }}
                >
                  ${product.price}
                </span>
              </>
            ) : (
              <span
                style={{ fontFamily: "var(--font-body)", fontSize: "16px", fontWeight: 500, color: "var(--green-primary)" }}
              >
                ${product.price}
              </span>
            )}
          </div>
        </div>
      </motion.article>
    </Link>
  );
}
