import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useCart } from "../store/cartStore";

const API_BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace('/api', '');

export default function ProductCard({ product }) {
  const [isAdded, setIsAdded] = useState(false);
  const add = useCart((state) => state.add);

  const categoryColor = product.category === "cosmetics" ? "primary" : "secondary";
  const categoryIcon = product.category === "cosmetics" ? "💄" : "🍯";

  const imageUrl = product.images?.[0] 
    ? product.images[0].startsWith('/uploads/')
      ? `${API_BASE_URL}${product.images[0]}`
      : product.images[0]
    : "https://via.placeholder.com/400";

  const handleAddToCart = (e) => {
    e.preventDefault();
    add(product, 1);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <Link to={`/product/${product._id}`}>
      <motion.div
        whileHover={{ y: -8 }}
        transition={{ duration: 0.3 }}
        className="group relative bg-white rounded-2xl shadow-soft border border-gray-100 overflow-hidden hover:shadow-soft-lg transition-all duration-300"
      >
        {/* Category Badge */}
        <div className="absolute top-4 left-4 z-10">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className={`px-3 py-1.5 rounded-full backdrop-blur-md ${
              categoryColor === "primary"
                ? "bg-primary-100/90 text-primary-700"
                : "bg-secondary-100/90 text-secondary-700"
            } text-xs font-semibold flex items-center space-x-1 shadow-sm`}
          >
            <span>{categoryIcon}</span>
            <span className="capitalize">{product.category}</span>
          </motion.div>
        </div>

        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
          <motion.img
            src={imageUrl}
            alt={product.title}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.4 }}
          />
          
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        {/* Content */}
        <div className="p-5">
          {/* Title */}
          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors duration-300">
            {product.title}
          </h3>
          
          {/* Description */}
          <p className="text-sm text-gray-500 mb-3 line-clamp-2 h-10">
            {product.shortDesc}
          </p>

          {/* Price & Rating */}
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="text-2xl font-bold text-gray-900">
                ${product.price}
              </span>
            </div>
            <div className="flex items-center space-x-1 px-2 py-1 bg-yellow-50 rounded-lg">
              <span className="text-yellow-500">⭐</span>
              <span className="text-sm font-medium text-gray-700">
                {product.rating || 5.0}
              </span>
            </div>
          </div>

          {/* Add to Cart Button */}
          <motion.button
            onClick={handleAddToCart}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`w-full py-3 rounded-xl font-medium transition-all duration-300 shadow-sm hover:shadow-md ${
              isAdded
                ? "bg-green-500 text-white"
                : categoryColor === "primary"
                ? "bg-gradient-to-r from-primary-500 to-primary-600 text-white"
                : "bg-gradient-to-r from-secondary-500 to-secondary-600 text-white"
            }`}
          >
            <motion.span
              key={isAdded ? "added" : "add"}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              {isAdded ? "✓ Added to Cart" : "Add to Cart"}
            </motion.span>
          </motion.button>
        </div>

        {/* Quick View Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <span className="text-sm">👁️</span>
        </motion.div>
      </motion.div>
    </Link>
  );
}
