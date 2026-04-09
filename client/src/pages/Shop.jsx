import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { api } from "../app/api";
import ProductCard from "../components/ProductCard";
import FilterBar from "../components/FilterBar";
import Loader from "../components/Loader";

const cardIn = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.4,0,0.2,1] } },
};

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts]         = useState([]);
  const [loading, setLoading]           = useState(true);
  const [showMobileFilter, setShowMobileFilter] = useState(false);

  const currentCategory = searchParams.get("category") || "";

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = {};
        const category = searchParams.get("category");
        const q        = searchParams.get("q");
        const minPrice = searchParams.get("minPrice");
        const maxPrice = searchParams.get("maxPrice");
        const sort     = searchParams.get("sort");
        if (category) params.category = category;
        if (q)        params.q        = q;
        if (minPrice) params.minPrice = minPrice;
        if (maxPrice) params.maxPrice = maxPrice;
        if (sort)     params.sort     = sort;
        const res = await api.get("/products", { params });
        setProducts(res.data);
      } catch (e) { console.error("Failed to fetch products:", e); }
      finally { setLoading(false); }
    };
    fetchProducts();
  }, [searchParams]);

  const handleFilterChange = (filters) => {
    const params = {};
    if (filters.category) params.category = filters.category;
    if (filters.q)        params.q        = filters.q;
    if (filters.minPrice) params.minPrice = filters.minPrice;
    if (filters.maxPrice) params.maxPrice = filters.maxPrice;
    if (filters.sort)     params.sort     = filters.sort;
    setSearchParams(params);
  };

  const pageTitle = currentCategory
    ? currentCategory.charAt(0).toUpperCase() + currentCategory.slice(1)
    : "All Products";

  return (
    <div style={{ backgroundColor: "var(--bg-primary)", minHeight: "100vh", paddingTop: 60 }}>

      {/* ── PAGE HEADER ─────────────────────────── */}
      <div
        className="relative overflow-hidden py-16 px-6"
        style={{ backgroundColor: "var(--bg-secondary)" }}
      >
        {/* Dot pattern */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: "radial-gradient(circle, rgba(61,90,71,0.05) 1px, transparent 1px)", backgroundSize: "24px 24px" }}
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative max-w-7xl mx-auto"
        >
          <span className="section-label">The Collection</span>
          <h1
            style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 400, color: "var(--text-dark)", lineHeight: 1.1, marginTop: 6 }}
          >
            {pageTitle}
          </h1>
          <p
            className="mt-3"
            style={{ fontFamily: "var(--font-body)", fontSize: "15px", fontWeight: 300, color: "var(--text-muted)" }}
          >
            Natural products for a conscious lifestyle
          </p>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12">
        <div className="flex gap-10">

          {/* ── SIDEBAR FILTERS (desktop) ─────────── */}
          <aside className="hidden lg:block w-60 shrink-0">
            <FilterBar onFilterChange={handleFilterChange} />
          </aside>

          {/* ── MAIN CONTENT ──────────────────────── */}
          <div className="flex-1 min-w-0">

            {/* Top bar: count + sort + mobile filter btn */}
            <div className="flex items-center justify-between mb-8">
              <p style={{ fontFamily: "var(--font-body)", fontSize: "13px", fontWeight: 300, color: "var(--text-muted)", fontStyle: "italic" }}>
                {loading ? "Loading…" : `${products.length} ${products.length === 1 ? "product" : "products"} found`}
              </p>

              <div className="flex items-center gap-3">
                {/* Mobile filter toggle */}
                <button
                  className="lg:hidden btn-ghost"
                  style={{ padding: "0.5rem 1rem", fontSize: "12px" }}
                  onClick={() => setShowMobileFilter(true)}
                >
                  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 4h18M7 8h10M10 12h4"/>
                  </svg>
                  Filters
                </button>

                {/* Sort dropdown */}
                <SortSelect searchParams={searchParams} setSearchParams={setSearchParams} />
              </div>
            </div>

            {/* Products grid */}
            {loading ? (
              <Loader />
            ) : products.length === 0 ? (
              <EmptyState />
            ) : (
              <motion.div
                initial="hidden"
                animate="visible"
                variants={{ visible: { transition: { staggerChildren: 0.07 } } }}
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
              >
                {products.map((p) => (
                  <motion.div key={p._id} variants={cardIn}>
                    <ProductCard product={p} />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* ── MOBILE FILTER DRAWER ──────────────── */}
      <AnimatePresence>
        {showMobileFilter && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 lg:hidden"
              style={{ backgroundColor: "rgba(30,40,32,0.45)", backdropFilter: "blur(4px)" }}
              onClick={() => setShowMobileFilter(false)}
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 250 }}
              className="fixed bottom-0 left-0 right-0 z-50 lg:hidden max-h-[80vh] overflow-y-auto"
              style={{ backgroundColor: "var(--bg-warm-white)", borderRadius: "20px 20px 0 0", padding: "1.5rem 1.5rem 2rem" }}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", color: "var(--text-dark)", fontWeight: 400 }}>Filters</h3>
                <button onClick={() => setShowMobileFilter(false)} style={{ color: "var(--stone)", background: "none", border: "none", cursor: "pointer" }}>
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
                  </svg>
                </button>
              </div>
              <FilterBar onFilterChange={(f) => { handleFilterChange(f); setShowMobileFilter(false); }} />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Sort dropdown ──────────────────────────────────────── */
function SortSelect({ searchParams, setSearchParams }) {
  const current = searchParams.get("sort") || "";
  const opts = [
    { value: "",          label: "Default" },
    { value: "-createdAt",label: "Newest First" },
    { value: "price",     label: "Price: Low → High" },
    { value: "-price",    label: "Price: High → Low" },
  ];
  return (
    <select
      value={current}
      onChange={(e) => {
        const p = new URLSearchParams(searchParams);
        if (e.target.value) p.set("sort", e.target.value);
        else p.delete("sort");
        setSearchParams(p);
      }}
      style={{
        fontFamily: "var(--font-body)",
        fontSize: "13px",
        fontWeight: 300,
        color: "var(--text-body)",
        backgroundColor: "var(--bg-warm-white)",
        border: "1px solid var(--border-soft)",
        borderRadius: 100,
        padding: "0.5rem 1rem",
        outline: "none",
        cursor: "pointer",
        appearance: "none",
        paddingRight: "2rem",
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='none' stroke='%239A8E7E' stroke-width='1.5' viewBox='0 0 24 24'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E")`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "right 10px center",
      }}
    >
      {opts.map((o) => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
  );
}

/* ── Empty state ────────────────────────────────────────── */
function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      className="py-24 flex flex-col items-center text-center"
    >
      <div
        className="mb-6 flex items-center justify-center"
        style={{ width: 80, height: 80, borderRadius: "50%", backgroundColor: "var(--green-mist)" }}
      >
        <svg width="32" height="32" fill="none" stroke="var(--green-light)" strokeWidth="1.2" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="8"/>
          <path d="M21 21l-4.35-4.35"/>
          <path d="M11 8v6M8 11h6"/>
        </svg>
      </div>
      <p
        style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", fontWeight: 400, color: "var(--text-dark)", marginBottom: 8 }}
      >
        No products found
      </p>
      <p style={{ fontFamily: "var(--font-body)", fontSize: "14px", fontWeight: 300, color: "var(--text-muted)" }}>
        Try adjusting your filters or search terms
      </p>
    </motion.div>
  );
}
