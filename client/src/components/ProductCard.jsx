import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Heart, ShoppingBag } from "lucide-react";
import { useCart } from "../store/cartStore";

const API_BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace("/api", "");

export default function ProductCard({ product, showDiscount = false }) {
  const [isAdded, setIsAdded] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const add = useCart((state) => state.add);

  const imageUrl = product.images?.[0]
    ? product.images[0].startsWith("/uploads/")
      ? `${API_BASE_URL}${product.images[0]}`
      : product.images[0]
    : "https://via.placeholder.com/700x900/f5ede4/34241f?text=Vibio";

  const handleAddToCart = (event) => {
    event.preventDefault();
    add(product, 1);
    setIsAdded(true);
    window.setTimeout(() => setIsAdded(false), 1800);
  };

  const handleFavoriteToggle = (event) => {
    event.preventDefault();
    setIsFavorite((value) => !value);
  };

  return (
    <Link to={`/product/${product._id}`} className="block h-full">
      <motion.article
        whileHover={{ y: -8 }}
        transition={{ duration: 0.28, ease: "easeOut" }}
        className="group flex h-full flex-col rounded-[30px] border border-[rgba(83,57,41,0.08)] bg-[rgba(255,250,245,0.9)] p-3 shadow-[0_18px_42px_rgba(83,57,41,0.08)]"
      >
        <div className="relative overflow-hidden rounded-[24px] bg-[linear-gradient(180deg,#f6ece3_0%,#f0e2d3_100%)]">
          <div className="absolute left-4 top-4 z-10 rounded-full bg-[rgba(255,248,240,0.92)] px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[var(--accent-strong)]">
            {showDiscount ? "Editor's pick" : product.category}
          </div>

          <button
            onClick={handleFavoriteToggle}
            className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[rgba(255,248,240,0.92)] text-[var(--text)] shadow-[0_10px_20px_rgba(83,57,41,0.08)] transition-transform duration-200 hover:scale-105"
            aria-label="Toggle favorite"
          >
            <Heart
              className={`h-4 w-4 transition-colors duration-200 ${
                isFavorite ? "fill-[var(--accent)] text-[var(--accent)]" : "text-[var(--text)]"
              }`}
            />
          </button>

          <div className="aspect-[4/4.5] overflow-hidden">
            <motion.img
              src={imageUrl}
              alt={product.title}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/10 to-transparent" />
        </div>

        <div className="flex flex-1 flex-col px-1 pb-1 pt-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold leading-tight text-[var(--text)]">
                {product.title}
              </h3>
              <p className="mt-2 text-sm leading-7 text-[var(--muted)] line-clamp-2">
                {product.shortDesc || "Natural formula curated for modern self-care rituals."}
              </p>
            </div>
            <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-[var(--accent-strong)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>

          <div className="mt-5 flex items-center justify-between">
            <div>
              <p className="text-[0.7rem] uppercase tracking-[0.2em] text-[var(--muted)]">Price</p>
              <p className="mt-1 text-2xl font-extrabold text-[var(--accent-strong)]">
                ${Number(product.price).toFixed(2)}
              </p>
            </div>
            <div className="rounded-full bg-[rgba(219,140,69,0.12)] px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[var(--accent-strong)]">
              {product.stock > 0 ? "In Stock" : "Sold Out"}
            </div>
          </div>

          <motion.button
            onClick={handleAddToCart}
            whileTap={{ scale: 0.98 }}
            className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border px-4 py-3 text-sm font-semibold tracking-[0.08em] transition-all duration-250 ${
              isAdded
                ? "border-[rgba(126,162,108,0.35)] bg-[rgba(126,162,108,0.18)] text-[var(--text)]"
                : "border-[rgba(83,57,41,0.14)] bg-[rgba(255,252,248,0.96)] text-[var(--text)] hover:border-[rgba(219,140,69,0.32)] hover:bg-[rgba(255,248,240,1)]"
            }`}
          >
            <ShoppingBag className="h-4 w-4 text-[var(--accent-strong)]" />
            {isAdded ? "Added to cart" : "Add to cart"}
          </motion.button>
        </div>
      </motion.article>
    </Link>
  );
}
