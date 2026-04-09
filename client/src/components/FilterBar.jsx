import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ── Accordion section ───────────────────────────────────── */
function AccordionSection({ title, children }) {
  const [open, setOpen] = useState(true);
  return (
    <div style={{ borderBottom: "1px solid var(--border-soft)", paddingBottom: "1rem", marginBottom: "1rem" }}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full py-1"
        style={{ background: "none", border: "none", cursor: "pointer" }}
      >
        <span className="label-cinzel" style={{ color: "var(--green-primary)", fontSize: "10px" }}>{title}</span>
        <motion.svg
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          width="12" height="12" fill="none" stroke="var(--stone)" strokeWidth="1.5" viewBox="0 0 24 24"
        >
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
            <div className="pt-3">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Custom checkbox ─────────────────────────────────────── */
function GreenCheckbox({ checked, onChange, label }) {
  return (
    <label
      className="flex items-center gap-2.5 cursor-pointer py-1 group"
      style={{ fontFamily: "var(--font-body)", fontSize: "13.5px", fontWeight: 300, color: checked ? "var(--green-primary)" : "var(--text-body)" }}
    >
      <div
        className="flex items-center justify-center shrink-0 transition-all duration-200"
        style={{
          width: 16, height: 16,
          borderRadius: 4,
          border: `1.5px solid ${checked ? "var(--green-primary)" : "var(--border-medium)"}`,
          backgroundColor: checked ? "var(--green-primary)" : "transparent",
        }}
      >
        {checked && (
          <svg width="9" height="9" fill="none" stroke="white" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/>
          </svg>
        )}
      </div>
      {label}
    </label>
  );
}

export default function FilterBar({ onFilterChange }) {
  const [filters, setFilters] = useState({
    q: "", category: "", minPrice: "", maxPrice: "", sort: "",
  });

  const update = (key, value) => {
    const next = { ...filters, [key]: value };
    setFilters(next);
    onFilterChange(next);
  };

  const clear = () => {
    const empty = { q: "", category: "", minPrice: "", maxPrice: "", sort: "" };
    setFilters(empty);
    onFilterChange(empty);
  };

  const hasFilters = Object.values(filters).some((v) => v !== "");

  return (
    <div>
      {/* Search */}
      <div className="mb-6">
        <div
          className="flex items-center gap-2.5 px-3.5 py-2.5"
          style={{ border: "1px solid var(--border-soft)", borderRadius: 10, backgroundColor: "var(--bg-warm-white)" }}
        >
          <svg width="13" height="13" fill="none" stroke="var(--stone)" strokeWidth="1.5" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
          </svg>
          <input
            type="text"
            placeholder="Search products…"
            value={filters.q}
            onChange={(e) => update("q", e.target.value)}
            style={{
              flex: 1,
              border: "none",
              outline: "none",
              background: "transparent",
              fontFamily: "var(--font-body)",
              fontSize: "13px",
              fontWeight: 300,
              color: "var(--text-body)",
            }}
          />
        </div>
      </div>

      {/* Category */}
      <AccordionSection title="Category">
        <div className="space-y-0.5">
          {[["", "All"], ["cosmetics", "Cosmetics"], ["food", "Food & Tea"]].map(([value, label]) => (
            <GreenCheckbox
              key={value}
              checked={filters.category === value}
              onChange={() => update("category", value)}
              label={label}
            />
          ))}
        </div>
      </AccordionSection>

      {/* Price Range */}
      <AccordionSection title="Price Range">
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            value={filters.minPrice}
            onChange={(e) => update("minPrice", e.target.value)}
            min="0"
            style={{
              flex: 1, minWidth: 0,
              border: "1px solid var(--border-soft)",
              borderRadius: 8,
              padding: "0.45rem 0.65rem",
              fontFamily: "var(--font-body)",
              fontSize: "13px",
              fontWeight: 300,
              color: "var(--text-body)",
              backgroundColor: "var(--bg-warm-white)",
              outline: "none",
            }}
            onFocus={(e) => (e.target.style.borderColor = "var(--green-primary)")}
            onBlur={(e) => (e.target.style.borderColor = "var(--border-soft)")}
          />
          <span style={{ color: "var(--stone)", fontSize: "12px" }}>—</span>
          <input
            type="number"
            placeholder="Max"
            value={filters.maxPrice}
            onChange={(e) => update("maxPrice", e.target.value)}
            min="0"
            style={{
              flex: 1, minWidth: 0,
              border: "1px solid var(--border-soft)",
              borderRadius: 8,
              padding: "0.45rem 0.65rem",
              fontFamily: "var(--font-body)",
              fontSize: "13px",
              fontWeight: 300,
              color: "var(--text-body)",
              backgroundColor: "var(--bg-warm-white)",
              outline: "none",
            }}
            onFocus={(e) => (e.target.style.borderColor = "var(--green-primary)")}
            onBlur={(e) => (e.target.style.borderColor = "var(--border-soft)")}
          />
        </div>
      </AccordionSection>

      {/* Sort */}
      <AccordionSection title="Sort By">
        <div className="space-y-0.5">
          {[
            ["",          "Default"],
            ["-createdAt","Newest First"],
            ["price",     "Price: Low → High"],
            ["-price",    "Price: High → Low"],
          ].map(([value, label]) => (
            <GreenCheckbox
              key={value}
              checked={filters.sort === value}
              onChange={() => update("sort", value)}
              label={label}
            />
          ))}
        </div>
      </AccordionSection>

      {/* Clear filters */}
      <AnimatePresence>
        {hasFilters && (
          <motion.button
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            onClick={clear}
            className="btn-text mt-2"
            style={{ color: "var(--stone)", fontSize: "12px" }}
          >
            <svg width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
            </svg>
            Clear all filters
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
