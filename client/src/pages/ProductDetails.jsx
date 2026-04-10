import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Heart, Minus, Plus, ShoppingBag, Star } from "lucide-react";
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
    <div style={{ borderBottom: "1px solid rgba(83,57,41,0.1)" }}>
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-4"
        style={{ background: "none", border: "none", cursor: "pointer" }}
      >
        <span className="text-sm font-semibold tracking-wide" style={{ color: "var(--text)" }}>
          {title}
        </span>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }}>
          <svg width="14" height="14" fill="none" stroke="var(--muted)" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/>
          </svg>
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            style={{ overflow: "hidden" }}
          >
            <div className="pb-5 text-sm leading-7" style={{ color: "var(--muted)" }}>
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ProductDetails() {
  const { id }      = useParams();
  const navigate    = useNavigate();
  const [product, setProduct]     = useState(null);
  const [related, setRelated]     = useState([]);
  const [loading, setLoading]     = useState(true);
  const [qty, setQty]             = useState(1);
  const [toast, setToast]         = useState(null);
  const [activeImg, setActiveImg] = useState(0);
  const [isWished, setIsWished]   = useState(false);
  const [adding, setAdding]       = useState(false);
  const add = useCart((s) => s.add);

  useEffect(() => {
    const fetch_ = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/products/${id}`);
        setProduct(res.data);
        setActiveImg(0);
        const rel = await api.get("/products", {
          params: { category: res.data.category, sort: "-createdAt" },
        });
        setRelated(rel.data.filter((p) => p._id !== id).slice(0, 3));
      } catch (e) { console.error(e); }
      finally { setLoading(false); }
    };
    fetch_();
  }, [id]);

  const handleAddToCart = () => {
    if (adding) return;
    add(product, qty);
    setAdding(true);
    setToast("Added to your bag!");
    setTimeout(() => setAdding(false), 2000);
  };

  if (loading) return <Loader />;
  if (!product) return (
    <div className="page-shell" style={{ minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <p style={{ color: "var(--muted)" }}>Product not found.</p>
    </div>
  );

  const images = product.images?.length ? product.images : [];
  const rating = product.rating || 5;

  return (
    <div className="page-shell">
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}

      {/* ── PAGE HEADER ─────────────────────────── */}
      <div className="page-header">
        <div className="page-container">
          {/* Breadcrumb */}
          <nav className="breadcrumb mb-3">
            <Link to="/" style={{ color: "var(--muted)", textDecoration: "none" }}>Home</Link>
            <span className="breadcrumb-sep">›</span>
            <Link to="/shop" style={{ color: "var(--muted)", textDecoration: "none" }}>Shop</Link>
            <span className="breadcrumb-sep">›</span>
            <Link
              to={`/shop?category=${product.category}`}
              style={{ color: "var(--muted)", textDecoration: "none", textTransform: "capitalize" }}
            >
              {product.category}
            </Link>
            <span className="breadcrumb-sep">›</span>
            <span style={{ color: "var(--accent-strong)" }}>{product.title}</span>
          </nav>

          <motion.button
            onClick={() => navigate(-1)}
            whileHover={{ x: -3 }}
            className="inline-flex items-center gap-2 text-sm font-semibold"
            style={{ background: "none", border: "none", cursor: "pointer", color: "var(--muted)" }}
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </motion.button>
        </div>
      </div>

      {/* ── MAIN GRID ───────────────────────────── */}
      <div className="page-container" style={{ paddingBlock: "clamp(2.5rem,5vw,4rem)" }}>
        <div className="grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:gap-16 xl:gap-20">

          {/* LEFT — gallery ─────────────────────── */}
          <div>
            {/* Main image */}
            <div
              className="relative overflow-hidden"
              style={{
                borderRadius: 28,
                background: "linear-gradient(180deg,#f5e8d8 0%,#eddacc 100%)",
                aspectRatio: "4/5",
                border: "1px solid rgba(83,57,41,0.08)",
                boxShadow: "0 30px 70px rgba(95,68,46,0.11)",
              }}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImg}
                  src={imgSrc(images[activeImg]) || `https://via.placeholder.com/700x900/f5e8d8/34241f?text=${encodeURIComponent(product.title)}`}
                  alt={`${product.title} — view ${activeImg + 1}`}
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.42, ease: [0.4, 0, 0.2, 1] }}
                />
              </AnimatePresence>

              {/* Gallery nav arrows — only if multiple images */}
              {images.length > 1 && (
                <>
                  <button
                    onClick={() => setActiveImg((activeImg - 1 + images.length) % images.length)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center justify-center rounded-full transition-all duration-200"
                    style={{
                      width: 38, height: 38,
                      background: "rgba(255,250,245,0.88)",
                      border: "1px solid rgba(83,57,41,0.12)",
                      boxShadow: "0 8px 20px rgba(83,57,41,0.1)",
                      cursor: "pointer",
                    }}
                    aria-label="Previous image"
                  >
                    <ArrowLeft className="h-4 w-4" style={{ color: "var(--text)" }} />
                  </button>
                  <button
                    onClick={() => setActiveImg((activeImg + 1) % images.length)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center justify-center rounded-full transition-all duration-200"
                    style={{
                      width: 38, height: 38,
                      background: "rgba(255,250,245,0.88)",
                      border: "1px solid rgba(83,57,41,0.12)",
                      boxShadow: "0 8px 20px rgba(83,57,41,0.1)",
                      cursor: "pointer",
                    }}
                    aria-label="Next image"
                  >
                    <ArrowRight className="h-4 w-4" style={{ color: "var(--text)" }} />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail strip */}
            {images.length > 1 && (
              <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
                {images.map((img, i) => (
                  <motion.button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.96 }}
                    className="shrink-0 overflow-hidden"
                    style={{
                      width: 76, height: 90,
                      borderRadius: 14,
                      border: `2px solid ${i === activeImg ? "var(--accent)" : "rgba(83,57,41,0.1)"}`,
                      background: "linear-gradient(180deg,#f5e8d8 0%,#eddacc 100%)",
                      cursor: "pointer",
                      padding: 0,
                      opacity: i === activeImg ? 1 : 0.58,
                      transition: "opacity 0.2s, border-color 0.2s",
                    }}
                    aria-label={`View ${i + 1}`}
                  >
                    <img src={imgSrc(img)} alt="" className="w-full h-full object-cover" />
                  </motion.button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT — info ───────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col"
          >
            {/* Category tag + wishlist row */}
            <div className="flex items-center justify-between mb-5">
              <span className="tag-pill" style={{ textTransform: "capitalize" }}>
                {product.category}
              </span>
              <motion.button
                onClick={() => setIsWished(!isWished)}
                whileHover={{ scale: 1.12 }}
                whileTap={{ scale: 0.88 }}
                className="flex items-center justify-center rounded-full"
                style={{
                  width: 42, height: 42,
                  border: "1px solid rgba(83,57,41,0.12)",
                  background: "rgba(255,252,248,0.9)",
                  cursor: "pointer",
                  color: isWished ? "var(--accent-strong)" : "var(--muted)",
                }}
                aria-label="Add to wishlist"
              >
                <Heart
                  className="h-4 w-4"
                  fill={isWished ? "var(--accent-strong)" : "none"}
                  stroke={isWished ? "var(--accent-strong)" : "currentColor"}
                />
              </motion.button>
            </div>

            {/* Title */}
            <h1
              className="luxury-heading mb-4 leading-tight"
              style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", color: "var(--text)" }}
            >
              {product.title}
            </h1>

            {/* Stars + rating */}
            <div className="flex items-center gap-2 mb-5">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4"
                    fill={i < rating ? "var(--accent)" : "transparent"}
                    stroke={i < rating ? "var(--accent)" : "rgba(83,57,41,0.3)"}
                  />
                ))}
              </div>
              <span className="text-sm font-semibold" style={{ color: "var(--muted)" }}>
                {rating}.0 / 5.0
              </span>
            </div>

            {/* Divider */}
            <div className="section-divider mb-6" />

            {/* Price */}
            <div className="mb-6">
              <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: "var(--muted)" }}>
                Price
              </p>
              <p
                className="luxury-heading"
                style={{ fontSize: "2.4rem", color: "var(--accent-strong)", lineHeight: 1 }}
              >
                ${Number(product.price).toFixed(2)}
              </p>
            </div>

            {/* Short description */}
            <p className="text-base leading-7 mb-7" style={{ color: "var(--muted)" }}>
              {product.shortDesc || product.longDesc}
            </p>

            {/* Tags */}
            {product.tags?.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-7">
                {product.tags.map((tag, i) => (
                  <span key={i} className="tag-pill">{tag}</span>
                ))}
              </div>
            )}

            {/* Stock */}
            <div className="mb-7">
              <span className={product.stock > 0 ? "stock-badge-in" : "stock-badge-out"}>
                <span
                  style={{
                    width: 6, height: 6, borderRadius: "50%",
                    backgroundColor: product.stock > 0 ? "#5a7a42" : "var(--accent-strong)",
                    display: "inline-block",
                  }}
                />
                {product.stock > 0 ? `In Stock (${product.stock} available)` : "Out of Stock"}
              </span>
            </div>

            {/* Qty + Add to Cart */}
            <div className="flex items-center gap-4 mb-4">
              <div className="qty-control">
                <button
                  className="qty-btn"
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="qty-val">{qty}</span>
                <button
                  className="qty-btn"
                  onClick={() => setQty(Math.min(product.stock, qty + 1))}
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <motion.button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                whileHover={{ scale: product.stock > 0 ? 1.02 : 1 }}
                whileTap={{ scale: product.stock > 0 ? 0.97 : 1 }}
                className="lux-button flex-1"
                style={{
                  opacity: product.stock === 0 ? 0.45 : 1,
                  cursor: product.stock === 0 ? "not-allowed" : "pointer",
                  background: adding
                    ? "linear-gradient(135deg,#7ea26c,#5a7a42)"
                    : undefined,
                }}
              >
                {adding ? (
                  <>
                    <Check className="h-4 w-4" />
                    Added!
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" />
                    {product.stock === 0 ? "Out of Stock" : "Add to Bag"}
                  </>
                )}
              </motion.button>
            </div>

            {/* Go to cart */}
            <button
              onClick={() => navigate("/cart")}
              className="ghost-button w-full mb-8 text-sm"
              style={{ fontSize: "0.85rem" }}
            >
              View Bag
            </button>

            {/* Trust strip */}
            <div
              className="flex items-center gap-3 px-4 py-3 mb-8"
              style={{
                background: "rgba(219,140,69,0.07)",
                borderRadius: 14,
                border: "1px solid rgba(219,140,69,0.15)",
              }}
            >
              <svg width="16" height="16" fill="none" stroke="var(--accent-strong)" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"/>
              </svg>
              <p className="text-sm font-semibold" style={{ color: "var(--accent-strong)" }}>
                Cash on Delivery — pay when your order arrives
              </p>
            </div>

            {/* Feature list */}
            <div className="mb-8 space-y-2.5">
              {["100% natural ingredients", "Cruelty-free & eco-packaged", "Free delivery on all orders"].map((f) => (
                <div key={f} className="flex items-center gap-2.5">
                  <div
                    style={{
                      width: 20, height: 20, borderRadius: "50%",
                      background: "rgba(140,154,112,0.18)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Check className="h-3 w-3" style={{ color: "#5a7a42" }} />
                  </div>
                  <span className="text-sm" style={{ color: "var(--muted)" }}>{f}</span>
                </div>
              ))}
            </div>

            {/* Accordion sections */}
            <div style={{ borderTop: "1px solid rgba(83,57,41,0.1)" }}>
              <Accordion title="Full Description" defaultOpen={true}>
                {product.longDesc || product.shortDesc || "Premium quality, naturally formulated."}
              </Accordion>
              <Accordion title="Ingredients">
                {product.tags?.join(", ") || "All-natural, sustainably sourced ingredients."}
              </Accordion>
              <Accordion title="Shipping & Returns">
                Free delivery on all orders. Cash on delivery available. 30-day hassle-free returns.
              </Accordion>
            </div>
          </motion.div>
        </div>

        {/* ── RELATED PRODUCTS ───────────────────── */}
        {related.length > 0 && (
          <div className="mt-20">
            <div className="section-divider mb-14" />

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="mb-10"
            >
              <span className="section-eyebrow">More to Discover</span>
              <h2 className="section-title mt-4 text-[clamp(2rem,4vw,3rem)]" style={{ color: "var(--text)" }}>
                You may also like
              </h2>
            </motion.div>

            <div className="grid gap-6 md:grid-cols-3">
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
