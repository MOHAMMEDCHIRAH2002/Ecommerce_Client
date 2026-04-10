import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Coffee, Leaf, Sparkles } from "lucide-react";
import { api } from "../app/api";
import FilterBar from "../components/FilterBar";
import Loader from "../components/Loader";
import ProductCard from "../components/ProductCard";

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

  const heading = useMemo(() => {
    const category = searchParams.get("category");
    if (category === "cosmetics") return "Shop botanical skincare";
    if (category === "food") return "Shop coffee and tea rituals";
    return "Shop natural rituals";
  }, [searchParams]);

  return (
    <div className="page-shell">
      <div className="page-container py-10">
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="overflow-hidden rounded-[38px] border border-[rgba(83,57,41,0.08)] bg-[rgba(255,250,245,0.88)] px-6 py-8 shadow-[0_28px_60px_rgba(83,57,41,0.08)] sm:px-8 sm:py-10"
        >
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
            <div>
              <span className="section-eyebrow">Collection</span>
              <h1 className="section-title mt-4 text-5xl text-[var(--text)] md:text-6xl">
                {heading}
              </h1>
              <p className="section-subtitle mt-5 max-w-[560px] text-base md:text-lg">
                Discover premium natural products presented with a softer, more editorial shopping
                experience across cosmetics, coffee, and tea.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { icon: Leaf, label: "Botanical formulas" },
                { icon: Coffee, label: "Coffee and tea" },
                { icon: Sparkles, label: "Luxury interactions" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-[22px] border border-[rgba(83,57,41,0.08)] bg-[rgba(255,248,240,0.9)] p-4"
                >
                  <item.icon className="h-5 w-5 text-[var(--accent-strong)]" />
                  <p className="mt-3 text-sm font-semibold text-[var(--text)]">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        <FilterBar onFilterChange={handleFilterChange} />

        {loading ? (
          <Loader />
        ) : products.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="card p-10 text-center"
          >
            <p className="text-5xl">No items</p>
            <p className="mt-4 text-lg font-semibold text-[var(--text)]">No products found</p>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Try adjusting the filters or search for another ritual.
            </p>
          </motion.div>
        ) : (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-6 flex items-center justify-between"
            >
              <p className="text-sm tracking-[0.12em] text-[var(--muted)] uppercase">
                {products.length} product{products.length !== 1 ? "s" : ""} available
              </p>
            </motion.div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {products.map((product, index) => (
                <motion.div
                  key={product._id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.04 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
