import { useState } from "react";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal, X } from "lucide-react";

export default function FilterBar({ onFilterChange }) {
  const [filters, setFilters] = useState({
    q: "",
    category: "",
    minPrice: "",
    maxPrice: "",
    sort: "",
  });
  const [isExpanded, setIsExpanded] = useState(false);

  const handleChange = (key, value) => {
    const nextFilters = { ...filters, [key]: value };
    setFilters(nextFilters);
    onFilterChange(nextFilters);
  };

  const handleClear = () => {
    const clearedFilters = {
      q: "",
      category: "",
      minPrice: "",
      maxPrice: "",
      sort: "",
    };
    setFilters(clearedFilters);
    onFilterChange(clearedFilters);
  };

  const hasActiveFilters = Object.values(filters).some((value) => value !== "");

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="my-8 overflow-hidden rounded-[32px] border border-[rgba(83,57,41,0.08)] bg-[rgba(255,250,245,0.88)] p-5 shadow-[0_20px_42px_rgba(83,57,41,0.06)] sm:p-6"
    >
      <div className="mb-4 flex items-center justify-between md:hidden">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[rgba(219,140,69,0.12)] text-[var(--accent-strong)]">
            <SlidersHorizontal className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-semibold text-[var(--text)]">Filters</p>
            <p className="text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
              Refine your ritual
            </p>
          </div>
        </div>
        <button
          onClick={() => setIsExpanded((value) => !value)}
          className="rounded-full border border-[rgba(83,57,41,0.12)] px-4 py-2 text-sm font-semibold text-[var(--text)]"
        >
          {isExpanded ? "Close" : "Open"}
        </button>
      </div>

      <div className={`${isExpanded ? "block" : "hidden"} md:block`}>
        <div className="grid gap-4 md:grid-cols-6">
          <label className="md:col-span-2">
            <span className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
              <Search className="h-3.5 w-3.5" />
              Search
            </span>
            <input
              type="text"
              placeholder="Search by product name"
              value={filters.q}
              onChange={(event) => handleChange("q", event.target.value)}
              className="input"
            />
          </label>

          <label>
            <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
              Category
            </span>
            <select
              value={filters.category}
              onChange={(event) => handleChange("category", event.target.value)}
              className="input"
            >
              <option value="">All categories</option>
              <option value="cosmetics">Cosmetics</option>
              <option value="food">Coffee and Tea</option>
            </select>
          </label>

          <label>
            <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
              Min price
            </span>
            <input
              type="number"
              min="0"
              placeholder="0"
              value={filters.minPrice}
              onChange={(event) => handleChange("minPrice", event.target.value)}
              className="input"
            />
          </label>

          <label>
            <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
              Max price
            </span>
            <input
              type="number"
              min="0"
              placeholder="999"
              value={filters.maxPrice}
              onChange={(event) => handleChange("maxPrice", event.target.value)}
              className="input"
            />
          </label>

          <label>
            <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">
              Sort
            </span>
            <select
              value={filters.sort}
              onChange={(event) => handleChange("sort", event.target.value)}
              className="input"
            >
              <option value="">Default</option>
              <option value="-createdAt">Newest first</option>
              <option value="price">Price: low to high</option>
              <option value="-price">Price: high to low</option>
            </select>
          </label>
        </div>

        {hasActiveFilters && (
          <div className="mt-5 flex justify-end">
            <button
              onClick={handleClear}
              className="inline-flex items-center gap-2 rounded-full border border-[rgba(83,57,41,0.12)] bg-[rgba(255,248,240,0.9)] px-4 py-2 text-sm font-semibold text-[var(--text)] transition-colors duration-200 hover:border-[rgba(219,140,69,0.3)]"
            >
              <X className="h-4 w-4 text-[var(--accent-strong)]" />
              Clear filters
            </button>
          </div>
        )}
      </div>
    </motion.section>
  );
}
