import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { api } from "../app/api";
import { useCart } from "../store/cartStore";
import ProductCard from "../components/ProductCard";

const API_BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace("/api", "");

function getImageUrl(img) {
  if (!img) return null;
  return img.startsWith("/uploads/") ? `${API_BASE_URL}${img}` : img;
}

/* ── Skeleton loader ── */
function SkeletonDetails() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid md:grid-cols-2 gap-10">
        <div
          className="rounded-2xl animate-pulse"
          style={{ aspectRatio: "1 / 1", backgroundColor: "#F3F4F6" }}
        />
        <div className="space-y-4 pt-2">
          <div className="h-5 w-24 rounded-full animate-pulse" style={{ backgroundColor: "#EAF4EF" }} />
          <div className="h-8 w-3/4 rounded-lg animate-pulse" style={{ backgroundColor: "#F3F4F6" }} />
          <div className="h-4 w-full rounded animate-pulse" style={{ backgroundColor: "#F3F4F6" }} />
          <div className="h-4 w-5/6 rounded animate-pulse" style={{ backgroundColor: "#F3F4F6" }} />
          <div className="h-10 w-28 rounded-xl animate-pulse" style={{ backgroundColor: "#F3F4F6" }} />
        </div>
      </div>
    </div>
  );
}

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [activeImg, setActiveImg] = useState(0);
  const add = useCart((state) => state.add);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setActiveImg(0);
      try {
        const res = await api.get(`/products/${id}`);
        setProduct(res.data);
        const relatedRes = await api.get("/products", {
          params: { category: res.data.category, sort: "-createdAt" },
        });
        setRelated(relatedRes.data.filter((p) => p._id !== id).slice(0, 4));
      } catch (error) {
        console.error("Failed to fetch product:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    add(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2200);
  };

  if (loading) return <SkeletonDetails />;
  if (!product) return (
    <div
      className="max-w-6xl mx-auto px-4 py-24 text-center"
      style={{ fontFamily: "'Inter','Poppins',sans-serif" }}
    >
      <p style={{ color: "#6B7280" }}>Product not found.</p>
      <Link to="/shop" className="mt-4 inline-block text-[#2F6F4E] font-semibold underline">
        Back to Shop
      </Link>
    </div>
  );

  const images = product.images && product.images.length > 0
    ? product.images
    : [null];

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: "#F7F9F8", fontFamily: "'Inter','Poppins',sans-serif" }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* ── Breadcrumb ── */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="flex items-center gap-2 mb-8 text-[12.5px]"
          style={{ color: "#9CA3AF" }}
        >
          <Link to="/" className="hover:text-[#2F6F4E] transition-colors">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-[#2F6F4E] transition-colors">Shop</Link>
          <span>/</span>
          <span style={{ color: "#374151" }}>{product.title}</span>
        </motion.div>

        {/* ── Main Layout ── */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-14 mb-16">

          {/* ── Image Gallery ── */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-3"
          >
            {/* Main image */}
            <div
              className="relative overflow-hidden rounded-2xl"
              style={{
                aspectRatio: "1 / 1",
                backgroundColor: "#EAF4EF",
                border: "1px solid rgba(47,111,78,0.12)",
              }}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImg}
                  src={getImageUrl(images[activeImg])}
                  alt={product.title}
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  draggable={false}
                />
              </AnimatePresence>
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex gap-2.5 overflow-x-auto pb-1">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className="shrink-0 rounded-xl overflow-hidden transition-all duration-200"
                    style={{
                      width: 68,
                      height: 68,
                      border: `2px solid ${i === activeImg ? "#2F6F4E" : "#E2E8E5"}`,
                      boxShadow: i === activeImg ? "0 2px 8px rgba(47,111,78,0.2)" : "none",
                      backgroundColor: "#EAF4EF",
                    }}
                  >
                    <img
                      src={getImageUrl(img)}
                      alt={`view ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* ── Product Info ── */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-5 pt-1"
          >
            {/* Category + rating row */}
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span
                className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest"
                style={{ backgroundColor: "#EAF4EF", color: "#2F6F4E" }}
              >
                {product.category}
              </span>

              {/* Star rating */}
              <div className="flex items-center gap-1.5">
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg
                      key={star}
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill={star <= (product.rating || 5) ? "#2F6F4E" : "none"}
                      stroke="#2F6F4E"
                      strokeWidth="1.5"
                    >
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  ))}
                </div>
                <span className="text-[12px]" style={{ color: "#6B7280" }}>
                  {product.rating || 5}.0
                </span>
              </div>
            </div>

            {/* Title */}
            <h1
              className="font-bold text-[#1A1A1A] leading-tight"
              style={{ fontSize: "clamp(1.4rem, 3vw, 2rem)", letterSpacing: "-0.02em" }}
            >
              {product.title}
            </h1>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span
                className="font-bold"
                style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.2rem)", color: "#2F6F4E" }}
              >
                ${product.price}
              </span>
              {product.originalPrice && (
                <span className="text-[15px] text-gray-400 line-through">
                  ${product.originalPrice}
                </span>
              )}
            </div>

            {/* Divider */}
            <div style={{ height: 1, backgroundColor: "#E2E8E5" }} />

            {/* Description */}
            <p
              className="leading-relaxed text-[14px]"
              style={{ color: "#4B5563" }}
            >
              {product.longDesc || product.shortDesc}
            </p>

            {/* Tags */}
            {product.tags && product.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {product.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-full text-[12px]"
                    style={{ backgroundColor: "#F7F9F8", border: "1px solid #E2E8E5", color: "#6B7280" }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Stock indicator */}
            <div className="flex items-center gap-2">
              <span
                className="inline-block w-2 h-2 rounded-full"
                style={{ backgroundColor: product.stock > 0 ? "#22C55E" : "#EF4444" }}
              />
              <span className="text-[13px]" style={{ color: product.stock > 0 ? "#16A34A" : "#DC2626" }}>
                {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
              </span>
            </div>

            {/* Quantity + CTA */}
            <div className="flex items-center gap-3 pt-1">
              {/* Qty stepper */}
              <div
                className="flex items-center rounded-xl border overflow-hidden"
                style={{ borderColor: "#E2E8E5", backgroundColor: "#fff" }}
              >
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="px-4 py-3 text-[#374151] font-bold transition-colors hover:bg-[#F7F9F8]"
                  style={{ fontSize: 16 }}
                >
                  −
                </button>
                <span
                  className="px-5 text-[14px] font-semibold border-x select-none"
                  style={{ borderColor: "#E2E8E5", color: "#1A1A1A", minWidth: 44, textAlign: "center" }}
                >
                  {qty}
                </span>
                <button
                  onClick={() => setQty(Math.min(product.stock || 99, qty + 1))}
                  className="px-4 py-3 text-[#374151] font-bold transition-colors hover:bg-[#F7F9F8]"
                  style={{ fontSize: 16 }}
                >
                  +
                </button>
              </div>

              {/* Add to cart */}
              <motion.button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                whileHover={product.stock > 0 ? { scale: 1.025, boxShadow: "0 8px 24px rgba(47,111,78,0.35)" } : {}}
                whileTap={product.stock > 0 ? { scale: 0.97 } : {}}
                className="flex-1 flex items-center justify-center gap-2.5 py-3.5 rounded-xl text-white font-semibold text-[13.5px] transition-all duration-200"
                style={{
                  background: product.stock > 0
                    ? added
                      ? "linear-gradient(135deg, #6FAF8F 0%, #4A9A6A 100%)"
                      : "linear-gradient(135deg, #2F6F4E 0%, #3A8A60 100%)"
                    : "#D1D5DB",
                  boxShadow: product.stock > 0 ? "0 4px 14px rgba(47,111,78,0.22)" : "none",
                  cursor: product.stock === 0 ? "not-allowed" : "pointer",
                }}
              >
                <AnimatePresence mode="wait">
                  {added ? (
                    <motion.span
                      key="added"
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      Added to Cart
                    </motion.span>
                  ) : (
                    <motion.span
                      key="add"
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                        <line x1="3" y1="6" x2="21" y2="6" />
                        <path d="M16 10a4 4 0 0 1-8 0" />
                      </svg>
                      {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>

            {/* Go to cart */}
            <button
              onClick={() => navigate("/cart")}
              className="w-full py-3 rounded-xl border text-[13.5px] font-semibold transition-all duration-200"
              style={{ borderColor: "#E2E8E5", color: "#374151", backgroundColor: "#fff" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#2F6F4E";
                e.currentTarget.style.color = "#2F6F4E";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "#E2E8E5";
                e.currentTarget.style.color = "#374151";
              }}
            >
              View Cart
            </button>

            {/* Trust badges */}
            <div
              className="grid grid-cols-3 gap-2 pt-2"
              style={{ borderTop: "1px solid #E2E8E5" }}
            >
              {[
                { icon: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z", label: "Natural" },
                { icon: "M5 12h14M12 5l7 7-7 7", label: "Free Delivery $50+" },
                { icon: "M23 7l-7 5 7 5V7z M1 17V7l7 5-7 5z", label: "Cash on Delivery" },
              ].map(({ icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-1.5 py-3">
                  <span
                    className="w-8 h-8 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: "#EAF4EF" }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2F6F4E" strokeWidth="1.75" strokeLinecap="round">
                      <path d={icon} />
                    </svg>
                  </span>
                  <span className="text-[11px] text-center font-medium" style={{ color: "#6B7280" }}>
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ── Related Products ── */}
        {related.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
          >
            {/* Section header */}
            <div className="flex items-end justify-between mb-6">
              <div>
                <span
                  className="inline-flex items-center px-3 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-widest mb-2"
                  style={{ backgroundColor: "#EAF4EF", color: "#2F6F4E" }}
                >
                  You May Also Like
                </span>
                <h2
                  className="font-bold text-[#1A1A1A]"
                  style={{ fontSize: "clamp(1.1rem, 2.5vw, 1.5rem)", letterSpacing: "-0.01em" }}
                >
                  Related Products
                </h2>
              </div>
              <Link
                to={`/shop?category=${product.category}`}
                className="text-[13px] font-semibold flex items-center gap-1.5 transition-opacity hover:opacity-70"
                style={{ color: "#2F6F4E" }}
              >
                See All
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {related.map((p, i) => (
                <motion.div
                  key={p._id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.38, delay: i * 0.07 }}
                >
                  <ProductCard product={p} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

      </div>
    </div>
  );
}
