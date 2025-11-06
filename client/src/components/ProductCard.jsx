import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useCart } from "../store/cartStore";

const API_BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace('/api', '');

export default function ProductCard({ product, showDiscount = false }) {
  const [isAdded, setIsAdded] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const add = useCart((state) => state.add);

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

  const handleFavoriteToggle = (e) => {
    e.preventDefault();
    setIsFavorite(!isFavorite);
    // TODO: Add favorite to localStorage or backend
  };

  return (
    <Link to={`/product/${product._id}`}>
      <motion.div
        whileHover={{ y: -8 }}
        transition={{ duration: 0.3 }}
        className="group relative bg-white rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300"
      >
        {/* Discount Badge */}
        {showDiscount && product.discount && (
          <div className="absolute top-4 left-4 z-10">
            <div className="bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded">
              -{product.discount}%
            </div>
          </div>
        )}

        {/* Favorite Button */}
        <button
          onClick={handleFavoriteToggle}
          className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-md hover:scale-110 transition-transform duration-200"
        >
          <Heart
            size={20}
            className={`transition-colors duration-200 ${
              isFavorite ? "fill-red-500 stroke-red-500" : "stroke-gray-600"
            }`}
          />
        </button>

        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden bg-gray-50">
          <motion.img
            src={imageUrl}
            alt={product.title}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.4 }}
          />
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Title */}
          <h3 className="font-semibold text-gray-900 mb-1 line-clamp-1 text-base">
            {product.title}
          </h3>
          
          {/* Category (subtle) */}
          <p className="text-xs text-gray-400 uppercase tracking-wider mb-3">
            {product.category}
          </p>

          {/* Price */}
          <div className="mb-3">
            {showDiscount && product.originalPrice ? (
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-400 line-through">
                  ${product.originalPrice}
                </span>
                <span className="text-lg font-bold text-gray-900">
                  ${product.price}
                </span>
              </div>
            ) : (
              <span className="text-lg font-bold text-gray-900">
                ${product.price}
              </span>
            )}
          </div>

          {/* Add to Cart Button - More Visible */}
          <motion.button
            onClick={handleAddToCart}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`w-full py-2.5 rounded-lg font-medium transition-all duration-300 text-sm ${
              isAdded
                ? "bg-green-600 text-white"
                : "bg-gray-900 text-white hover:bg-gray-800"
            }`}
          >
            {isAdded ? "✓ Added" : "Add to Cart"}
          </motion.button>
        </div>
      </motion.div>
    </Link>
  );
}
