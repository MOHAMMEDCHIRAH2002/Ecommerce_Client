import { useState } from "react";
import { motion } from "framer-motion";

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
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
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
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="card p-6 mb-8"
    >
      {/* Mobile Filter Toggle */}
      <div className="md:hidden mb-4">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full flex items-center justify-between px-4 py-3 bg-gradient-to-r from-primary-50 to-secondary-50 rounded-xl font-medium text-gray-700"
        >
          <span className="flex items-center space-x-2">
            <span>🔍</span>
            <span>Filters</span>
            {hasActiveFilters && (
              <span className="px-2 py-0.5 bg-primary-500 text-white text-xs rounded-full">
                Active
              </span>
            )}
          </span>
          <motion.span
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            ▼
          </motion.span>
        </button>
      </div>

      {/* Filter Fields */}
      <motion.div
        initial={false}
        animate={{
          height: isExpanded || window.innerWidth >= 768 ? "auto" : 0,
          opacity: isExpanded || window.innerWidth >= 768 ? 1 : 0,
        }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          {/* Search */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              🔍 Search Products
            </label>
            <input
              type="text"
              placeholder="Search by name..."
              value={filters.q}
              onChange={(e) => handleChange("q", e.target.value)}
              className="input"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              📦 Category
            </label>
            <select
              value={filters.category}
              onChange={(e) => handleChange("category", e.target.value)}
              className="input"
            >
              <option value="">All Categories</option>
              <option value="cosmetics">💄 Cosmetics</option>
              <option value="food">🍯 Food</option>
            </select>
          </div>

          {/* Min Price */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              💵 Min Price
            </label>
            <input
              type="number"
              placeholder="$0"
              value={filters.minPrice}
              onChange={(e) => handleChange("minPrice", e.target.value)}
              className="input"
              min="0"
            />
          </div>

          {/* Max Price */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              💰 Max Price
            </label>
            <input
              type="number"
              placeholder="$999"
              value={filters.maxPrice}
              onChange={(e) => handleChange("maxPrice", e.target.value)}
              className="input"
              min="0"
            />
          </div>

          {/* Sort */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              ↕️ Sort By
            </label>
            <select
              value={filters.sort}
              onChange={(e) => handleChange("sort", e.target.value)}
              className="input"
            >
              <option value="">Default</option>
              <option value="-createdAt">Newest First</option>
              <option value="price">Price: Low → High</option>
              <option value="-price">Price: High → Low</option>
            </select>
          </div>
        </div>

        {/* Clear Filters Button */}
        {hasActiveFilters && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 flex justify-end"
          >
            <button
              onClick={handleClear}
              className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-primary-600 border-2 border-gray-300 hover:border-primary-400 rounded-xl transition-all duration-300"
            >
              ✕ Clear All Filters
            </button>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
}
