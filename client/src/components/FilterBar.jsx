import { useState } from "react";

export default function FilterBar({ onFilterChange }) {
  const [filters, setFilters] = useState({
    q: "",
    category: "",
    minPrice: "",
    maxPrice: "",
    sort: "",
  });

  const handleChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border p-6 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {/* Search */}
        <input
          type="text"
          placeholder="Search products..."
          value={filters.q}
          onChange={(e) => handleChange("q", e.target.value)}
          className="border rounded-xl px-3 py-2 focus:ring-2 focus:ring-pink-300 focus:outline-none"
        />

        {/* Category */}
        <select
          value={filters.category}
          onChange={(e) => handleChange("category", e.target.value)}
          className="border rounded-xl px-3 py-2 focus:ring-2 focus:ring-pink-300 focus:outline-none"
        >
          <option value="">All Categories</option>
          <option value="cosmetics">💄 Cosmetics</option>
          <option value="food">🍯 Food</option>
        </select>

        {/* Min Price */}
        <input
          type="number"
          placeholder="Min Price"
          value={filters.minPrice}
          onChange={(e) => handleChange("minPrice", e.target.value)}
          className="border rounded-xl px-3 py-2 focus:ring-2 focus:ring-pink-300 focus:outline-none"
        />

        {/* Max Price */}
        <input
          type="number"
          placeholder="Max Price"
          value={filters.maxPrice}
          onChange={(e) => handleChange("maxPrice", e.target.value)}
          className="border rounded-xl px-3 py-2 focus:ring-2 focus:ring-pink-300 focus:outline-none"
        />

        {/* Sort */}
        <select
          value={filters.sort}
          onChange={(e) => handleChange("sort", e.target.value)}
          className="border rounded-xl px-3 py-2 focus:ring-2 focus:ring-pink-300 focus:outline-none"
        >
          <option value="">Sort By</option>
          <option value="-createdAt">Newest First</option>
          <option value="price">Price: Low to High</option>
          <option value="-price">Price: High to Low</option>
        </select>
      </div>
    </div>
  );
}
