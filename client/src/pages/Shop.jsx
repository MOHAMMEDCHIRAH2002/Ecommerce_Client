import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { api } from "../app/api";
import ProductCard from "../components/ProductCard";
import FilterBar from "../components/FilterBar";

/* ── Skeleton card for loading state ── */
function SkeletonCard() {
  return (
    <div className="rounded-2xl overflow-hidden border border-[#E2E8E5] bg-white">
      <div
        className="w-full animate-pulse"
        style={{ aspectRatio: "1 / 1", backgroundColor: "#F3F4F6" }}
      />
      <div className="px-4 pt-3 pb-4 space-y-2.5">
        <div className="h-3 w-16 rounded-full animate-pulse" style={{ backgroundColor: "#EAF4EF" }} />
        <div className="h-4 w-3/4 rounded-md animate-pulse" style={{ backgroundColor: "#F3F4F6" }} />
        <div className="h-4 w-1/2 rounded-md animate-pulse" style={{ backgroundColor: "#F3F4F6" }} />
      </div>
    </div>
  );
}

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = {};
        const category = searchParams.get("category");
        const q = searchParams.get("q");
        const minPrice = searchParams.get("minPrice");
        const maxPrice = searchParams.get("maxPrice");
        const sort = searchParams.get("sort");

        if (category) params.category = category;
        if (q) params.q = q;
        if (minPrice) params.minPrice = minPrice;
        if (maxPrice) params.maxPrice = maxPrice;
        if (sort) params.sort = sort;

        const res = await api.get("/products", { params });
        setProducts(res.data);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [searchParams]);

  const handleFilterChange = (filters) => {
    const params = {};
    if (filters.category) params.category = filters.category;
    if (filters.q) params.q = filters.q;
    if (filters.minPrice) params.minPrice = filters.minPrice;
    if (filters.maxPrice) params.maxPrice = filters.maxPrice;
    if (filters.sort) params.sort = filters.sort;
    setSearchParams(params);
  };

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: "#F7F9F8", fontFamily: "'Inter','Poppins',sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* ── Page Header ── */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8"
        >
          {/* Eyebrow pill */}
          <span
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest mb-3"
            style={{ backgroundColor: "#EAF4EF", color: "#2F6F4E" }}
          >
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            Our Collection
          </span>

          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
            <div>
              <h1
                className="font-bold text-[#1A1A1A] leading-tight"
                style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)", letterSpacing: "-0.02em" }}
              >
                Shop All Products
              </h1>
              <p className="text-[14px] mt-1" style={{ color: "#6B7280" }}>
                Premium natural cosmetics and wellness products
              </p>
            </div>

            {/* Results count — shows when loaded */}
            <AnimatePresence>
              {!loading && products.length > 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-[13px] shrink-0"
                  style={{ color: "#6B7280" }}
                >
                  <span
                    className="font-bold"
                    style={{ color: "#2F6F4E" }}
                  >
                    {products.length}
                  </span>{" "}
                  product{products.length !== 1 ? "s" : ""} found
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* ── Divider ── */}
        <div
          className="mb-8"
          style={{ height: 1, backgroundColor: "#E2E8E5" }}
        />

        {/* ── Filter Bar ── */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
        >
          <FilterBar onFilterChange={handleFilterChange} />
        </motion.div>

        {/* ── Products grid / loading / empty ── */}
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
            {Array.from({ length: 8 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : products.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center justify-center py-24 text-center"
          >
            {/* Decorative empty icon */}
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center mb-6"
              style={{ backgroundColor: "#EAF4EF" }}
            >
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2F6F4E" strokeWidth="1.5" strokeLinecap="round">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </div>
            <h3
              className="font-bold mb-2"
              style={{ fontSize: "1.1rem", color: "#1A1A1A" }}
            >
              No products found
            </h3>
            <p className="text-[13px]" style={{ color: "#6B7280", maxWidth: 280 }}>
              Try adjusting your filters or search terms to find what you're looking for.
            </p>
          </motion.div>
        ) : (
          <motion.div
            className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.06 } },
            }}
          >
            {products.map((product) => (
              <motion.div
                key={product._id}
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] } },
                }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
        )}

      </div>
    </div>
  );
}
