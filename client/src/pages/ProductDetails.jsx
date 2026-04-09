import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { api } from "../app/api";
import { useCart } from "../store/cartStore";
import Loader from "../components/Loader";
import Toast from "../components/Toast";
import ProductCard from "../components/ProductCard";

const API_BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace('/api', '');

function imgSrc(img) {
  if (!img) return null;
  return img.startsWith('/uploads/') ? `${API_BASE_URL}${img}` : img;
}

/* ── Accordion ───────────────────────────────────────────── */
function Accordion({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div style={{ borderBottom: "1px solid var(--border-soft)" }}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full py-4"
        style={{ background: "none", border: "none", cursor: "pointer" }}
      >
        <span style={{ fontFamily: "var(--font-body)", fontSize: "14px", fontWeight: 500, color: "var(--text-dark)" }}>{title}</span>
        <motion.svg animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.3 }} width="14" height="14" fill="none" stroke="var(--stone)" strokeWidth="1.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/>
        </motion.svg>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="pb-5" style={{ fontFamily: "var(--font-body)", fontSize: "14px", fontWeight: 300, color: "var(--text-muted)", lineHeight: 1.8 }}>
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ProductDetails() {
  const { id }     = useParams();
  const navigate   = useNavigate();
  const [product, setProduct]   = useState(null);
  const [related, setRelated]   = useState([]);
  const [loading, setLoading]   = useState(true);
  const [qty, setQty]           = useState(1);
  const [toast, setToast]       = useState(null);
  const [activeImg, setActiveImg] = useState(0);
  const add = useCart((s) => s.add);

  useEffect(() => {
    const fetch_ = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/products/${id}`);
        setProduct(res.data);
        setActiveImg(0);
        const rel = await api.get("/products", { params: { category: res.data.category, sort: "-createdAt" } });
        setRelated(rel.data.filter((p) => p._id !== id).slice(0, 3));
      } catch (e) { console.error("Failed to fetch product:", e); }
      finally { setLoading(false); }
    };
    fetch_();
  }, [id]);

  const handleAddToCart = () => {
    add(product, qty);
    setToast("Added to your bag!");
  };

  if (loading) return <Loader />;
  if (!product) return (
    <div style={{ minHeight: "100vh", backgroundColor: "var(--bg-primary)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <p style={{ fontFamily: "var(--font-body)", color: "var(--text-muted)" }}>Product not found.</p>
    </div>
  );

  const images = product.images?.length ? product.images : [];

  return (
    <div style={{ backgroundColor: "var(--bg-primary)", minHeight: "100vh", paddingTop: 60 }}>
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12">

        {/* ── BREADCRUMB ─────────────────────────── */}
        <nav className="flex items-center gap-2 mb-10" style={{ fontFamily: "var(--font-label)", fontSize: "10px", letterSpacing: "0.12em", color: "var(--text-light)", textTransform: "uppercase" }}>
          <Link to="/" style={{ color: "var(--text-light)", textDecoration: "none", transition: "color 0.2s" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--green-primary)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-light)")}>
            Home
          </Link>
          <span>›</span>
          <Link to="/shop" style={{ color: "var(--text-light)", textDecoration: "none", transition: "color 0.2s" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--green-primary)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-light)")}>
            Shop
          </Link>
          <span>›</span>
          <Link to={`/shop?category=${product.category}`}
            style={{ color: "var(--text-light)", textDecoration: "none", transition: "color 0.2s", textTransform: "capitalize" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--green-primary)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-light)")}>
            {product.category}
          </Link>
          <span>›</span>
          <span style={{ color: "var(--text-muted)" }}>{product.title}</span>
        </nav>

        {/* ── MAIN GRID 60/40 ────────────────────── */}
        <div className="grid lg:grid-cols-[3fr_2fr] gap-14 mb-24">

          {/* LEFT — Images */}
          <div className="space-y-3">
            {/* Main image with crossfade */}
            <div
              className="relative overflow-hidden"
              style={{ borderRadius: 20, backgroundColor: "var(--bg-soft-green)", aspectRatio: "4/5" }}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImg}
                  src={imgSrc(images[activeImg]) || "/placeholder.png"}
                  alt={`${product.title} — ${activeImg + 1}`}
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.42, ease: [0.4,0,0.2,1] }}
                />
              </AnimatePresence>

              {/* Corner marks */}
              <div className="absolute top-4 left-4 w-5 h-5 pointer-events-none" style={{ borderTop: "1.5px solid rgba(61,90,71,0.25)", borderLeft: "1.5px solid rgba(61,90,71,0.25)" }} />
              <div className="absolute bottom-4 right-4 w-5 h-5 pointer-events-none" style={{ borderBottom: "1.5px solid rgba(61,90,71,0.25)", borderRight: "1.5px solid rgba(61,90,71,0.25)" }} />
            </div>

            {/* Thumbnail strip */}
            {images.length > 1 && (
              <div className="flex gap-2.5">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className="shrink-0 overflow-hidden transition-all duration-250"
                    style={{
                      width: 72, height: 90,
                      borderRadius: 12,
                      border: `2px solid ${i === activeImg ? "var(--green-primary)" : "transparent"}`,
                      backgroundColor: "var(--bg-soft-green)",
                      cursor: "pointer",
                      padding: 0,
                      opacity: i === activeImg ? 1 : 0.6,
                    }}
                  >
                    <img src={imgSrc(img)} alt={`View ${i+1}`} className="w-full h-full object-cover"/>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT — Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
          >
            {/* Category tag */}
            <span className="badge-organic mb-5 inline-block" style={{ textTransform: "capitalize" }}>
              {product.category}
            </span>

            {/* Title */}
            <h1
              className="mb-5"
              style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.6rem,3vw,2.2rem)", fontWeight: 400, color: "var(--text-dark)", lineHeight: 1.15 }}
            >
              {product.title}
            </h1>

            {/* Stars */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="13" height="13" fill={i < (product.rating || 5) ? "var(--green-primary)" : "var(--green-pale)"} viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                ))}
              </div>
              <span style={{ fontFamily: "var(--font-body)", fontSize: "12px", fontWeight: 300, color: "var(--text-muted)" }}>
                {product.rating || 5}.0 / 5.0
              </span>
            </div>

            {/* Divider */}
            <div className="mb-6" style={{ height: 1, backgroundColor: "var(--border-soft)" }} />

            {/* Price */}
            <p
              className="mb-6"
              style={{ fontFamily: "var(--font-display)", fontSize: "2rem", fontWeight: 500, color: "var(--green-primary)", lineHeight: 1 }}
            >
              ${product.price}
            </p>

            {/* Description */}
            <p
              className="mb-6"
              style={{ fontFamily: "var(--font-body)", fontSize: "15px", fontWeight: 300, color: "var(--text-muted)", lineHeight: 1.85 }}
            >
              {product.shortDesc}
            </p>

            {/* Tags */}
            {product.tags?.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {product.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="badge-organic"
                    style={{ fontSize: "9px" }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Stock */}
            <p
              className="mb-8 flex items-center gap-2"
              style={{ fontFamily: "var(--font-body)", fontSize: "13px", fontWeight: 400 }}
            >
              <span
                style={{
                  width: 8, height: 8, borderRadius: "50%", display: "inline-block",
                  backgroundColor: product.stock > 0 ? "var(--green-primary)" : "#ef4444",
                }}
              />
              <span style={{ color: product.stock > 0 ? "var(--green-primary)" : "#ef4444" }}>
                {product.stock > 0 ? `In stock (${product.stock} available)` : "Out of stock"}
              </span>
            </p>

            {/* Quantity selector */}
            <div className="flex items-center gap-4 mb-5">
              <p className="label-cinzel" style={{ color: "var(--text-muted)", fontSize: "10px" }}>Qty</p>
              <div
                className="flex items-center"
                style={{ border: "1px solid var(--border-medium)", borderRadius: 100 }}
              >
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  style={{ width: 36, height: 36, borderRadius: "50%", border: "none", background: "none", fontSize: "18px", color: "var(--stone)", cursor: "pointer", lineHeight: 1 }}
                >−</button>
                <span style={{ width: 36, textAlign: "center", fontFamily: "var(--font-body)", fontSize: "14px", fontWeight: 500, color: "var(--text-dark)" }}>
                  {qty}
                </span>
                <button
                  onClick={() => setQty(Math.min(product.stock, qty + 1))}
                  style={{ width: 36, height: 36, borderRadius: "50%", border: "none", background: "none", fontSize: "18px", color: "var(--stone)", cursor: "pointer", lineHeight: 1 }}
                >+</button>
              </div>
            </div>

            {/* Add to cart */}
            <motion.button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="btn-organic w-full mb-3"
              whileHover={{ scale: product.stock > 0 ? 1.02 : 1 }}
              whileTap={{ scale: product.stock > 0 ? 0.97 : 1 }}
              style={{
                opacity: product.stock === 0 ? 0.4 : 1,
                cursor: product.stock === 0 ? "not-allowed" : "pointer",
              }}
            >
              {product.stock === 0 ? "Out of Stock" : "Add to Bag"}
            </motion.button>

            <button
              onClick={() => navigate("/cart")}
              className="btn-ghost w-full"
              style={{ fontSize: "12px", padding: "0.7rem" }}
            >
              View Bag
            </button>

            {/* Feature list */}
            <div className="mt-8 space-y-2">
              {["100% natural ingredients", "Cruelty-free & eco-packaged", "Cash on delivery available"].map((feat) => (
                <div key={feat} className="flex items-center gap-2.5">
                  <svg width="13" height="13" fill="none" stroke="var(--green-primary)" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/>
                  </svg>
                  <span style={{ fontFamily: "var(--font-body)", fontSize: "13px", fontWeight: 300, color: "var(--text-muted)" }}>
                    {feat}
                  </span>
                </div>
              ))}
            </div>

            {/* Accordions */}
            <div className="mt-8">
              <Accordion title="Description" defaultOpen={true}>
                {product.longDesc || product.shortDesc || "Premium quality product crafted with natural ingredients."}
              </Accordion>
              <Accordion title="Ingredients">
                {product.tags?.join(", ") || "All-natural, sustainably sourced ingredients."}
              </Accordion>
              <Accordion title="Shipping & Returns">
                Free delivery on all orders. 30-day hassle-free returns. Cash on delivery available.
              </Accordion>
            </div>
          </motion.div>
        </div>

        {/* ── RELATED PRODUCTS ───────────────────── */}
        {related.length > 0 && (
          <div>
            <div className="flex items-center gap-5 mb-10">
              <div style={{ flex: 1, height: 1, backgroundColor: "var(--border-soft)" }} />
              <p className="label-cinzel" style={{ color: "var(--text-muted)", fontSize: "10px" }}>You May Also Like</p>
              <div style={{ flex: 1, height: 1, backgroundColor: "var(--border-soft)" }} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {related.map((p, i) => (
                <motion.div
                  key={p._id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                >
                  <ProductCard product={p} />
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
