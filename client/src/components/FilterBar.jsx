import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const CATEGORIES = [
  { value: "", label: "All Products" },
  { value: "cosmetics", label: "Cosmetics" },
  { value: "food", label: "Coffee & Tea" },
];

const SORT_OPTIONS = [
  { value: "", label: "Featured" },
  { value: "-createdAt", label: "Newest" },
  { value: "price", label: "Price: Low → High" },
  { value: "-price", label: "Price: High → Low" },
];

export default function FilterBar({ onFilterChange }) {
  const [filters, setFilters] = useState({
    q: "",
    category: "",
    minPrice: "",
    maxPrice: "",
    sort: "",
  });
  const [searchFocused, setSearchFocused] = useState(false);
  const [priceOpen, setPriceOpen] = useState(false);
  const priceRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (priceRef.current && !priceRef.current.contains(e.target)) {
        setPriceOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const set = (key, value) => {
    const next = { ...filters, [key]: value };
    setFilters(next);
    onFilterChange(next);
  };

  const clear = () => {
    const cleared = { q: "", category: "", minPrice: "", maxPrice: "", sort: "" };
    setFilters(cleared);
    onFilterChange(cleared);
    setPriceOpen(false);
  };

  const hasPrice = filters.minPrice || filters.maxPrice;
  const hasActiveFilters = Object.values(filters).some((v) => v !== "");

  return (
    <div
      className="mb-8"
      style={{ fontFamily: "'Inter','Poppins',sans-serif" }}
    >
      {/* ── Row 1: Search + Sort ── */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-4">

        {/* Search */}
        <div
          className="flex items-center gap-2.5 flex-1 px-4 py-2.5 rounded-xl border transition-all duration-200"
          style={{
            backgroundColor: "#fff",
            borderColor: searchFocused ? "#2F6F4E" : "#E2E8E5",
            boxShadow: searchFocused ? "0 0 0 3px rgba(47,111,78,0.08)" : "none",
          }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke={searchFocused ? "#2F6F4E" : "#9CA3AF"}
            strokeWidth="2"
            strokeLinecap="round"
            style={{ flexShrink: 0, transition: "stroke 0.2s" }}
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input
            type="text"
            placeholder="Search products..."
            value={filters.q}
            onChange={(e) => set("q", e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            className="flex-1 bg-transparent outline-none text-[13px] text-[#1A1A1A] placeholder:text-[#9CA3AF]"
          />
          {filters.q && (
            <button
              onClick={() => set("q", "")}
              className="text-[#9CA3AF] hover:text-[#374151] transition-colors"
              style={{ fontSize: 16, lineHeight: 1 }}
            >
              ×
            </button>
          )}
        </div>

        {/* Sort */}
        <div className="relative">
          <select
            value={filters.sort}
            onChange={(e) => set("sort", e.target.value)}
            className="appearance-none pl-4 pr-9 py-2.5 rounded-xl border text-[13px] font-medium outline-none transition-all duration-200 cursor-pointer"
            style={{
              backgroundColor: "#fff",
              borderColor: "#E2E8E5",
              color: filters.sort ? "#2F6F4E" : "#6B7280",
            }}
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
          <svg
            width="11"
            height="11"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#9CA3AF"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </div>

        {/* Price dropdown trigger */}
        <div className="relative" ref={priceRef}>
          <button
            onClick={() => setPriceOpen((v) => !v)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border text-[13px] font-medium transition-all duration-200"
            style={{
              backgroundColor: hasPrice ? "#EAF4EF" : "#fff",
              borderColor: hasPrice ? "#2F6F4E" : "#E2E8E5",
              color: hasPrice ? "#2F6F4E" : "#6B7280",
            }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="12" y1="1" x2="12" y2="23" />
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
            {hasPrice
              ? `$${filters.minPrice || "0"} – $${filters.maxPrice || "∞"}`
              : "Price"}
            <svg
              width="10"
              height="10"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              style={{ transform: priceOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s" }}
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>

          <AnimatePresence>
            {priceOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.97 }}
                transition={{ duration: 0.18 }}
                className="absolute right-0 top-full mt-2 z-30 p-4 rounded-2xl border"
                style={{
                  backgroundColor: "#fff",
                  borderColor: "#E2E8E5",
                  boxShadow: "0 8px 32px rgba(0,0,0,0.10)",
                  minWidth: 220,
                }}
              >
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#6B7280] mb-3">
                  Price Range
                </p>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    placeholder="Min"
                    value={filters.minPrice}
                    onChange={(e) => set("minPrice", e.target.value)}
                    min="0"
                    className="w-full px-3 py-2 rounded-lg border text-[13px] outline-none transition-all"
                    style={{ borderColor: "#E2E8E5", color: "#1A1A1A" }}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "#2F6F4E")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "#E2E8E5")}
                  />
                  <span className="text-[#9CA3AF] text-sm shrink-0">–</span>
                  <input
                    type="number"
                    placeholder="Max"
                    value={filters.maxPrice}
                    onChange={(e) => set("maxPrice", e.target.value)}
                    min="0"
                    className="w-full px-3 py-2 rounded-lg border text-[13px] outline-none transition-all"
                    style={{ borderColor: "#E2E8E5", color: "#1A1A1A" }}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "#2F6F4E")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "#E2E8E5")}
                  />
                </div>
                {hasPrice && (
                  <button
                    onClick={() => { set("minPrice", ""); set("maxPrice", ""); setPriceOpen(false); }}
                    className="mt-3 w-full text-[12px] text-[#2F6F4E] font-semibold hover:opacity-70 transition-opacity"
                  >
                    Clear price
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ── Row 2: Category pills ── */}
      <div className="flex items-center gap-2 flex-wrap">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.value}
            onClick={() => set("category", cat.value)}
            className="px-4 py-1.5 rounded-full text-[12.5px] font-semibold border transition-all duration-200"
            style={
              filters.category === cat.value
                ? {
                    backgroundColor: "#2F6F4E",
                    borderColor: "#2F6F4E",
                    color: "#fff",
                    boxShadow: "0 2px 8px rgba(47,111,78,0.22)",
                  }
                : {
                    backgroundColor: "#fff",
                    borderColor: "#E2E8E5",
                    color: "#6B7280",
                  }
            }
          >
            {cat.label}
          </button>
        ))}

        <AnimatePresence>
          {hasActiveFilters && (
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.18 }}
              onClick={clear}
              className="px-4 py-1.5 rounded-full text-[12.5px] font-semibold border transition-all duration-200 flex items-center gap-1.5"
              style={{
                backgroundColor: "#FFF5F5",
                borderColor: "#FCA5A5",
                color: "#DC2626",
              }}
            >
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
              Clear all
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
